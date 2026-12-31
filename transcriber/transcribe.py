import argparse
import json
from pathlib import Path
import sys

import av
from faster_whisper import WhisperModel

# PyAV 19+ removed `metadata_errors` from `av.open`, which faster-whisper 1.2.1 still passes.
_orig_av_open = av.open


def _av_open_compat(*args, **kwargs):
    try:
        return _orig_av_open(*args, **kwargs)
    except TypeError as exc:
        if "metadata_errors" in str(exc) and "metadata_errors" in kwargs:
            kwargs.pop("metadata_errors")
            return _orig_av_open(*args, **kwargs)
        raise


av.open = _av_open_compat

AUDIO_EXTENSIONS = (
    "*.wav",
    "*.mp3",
    "*.m4a",
    "*.aac",
    "*.flac",
    "*.ogg",
    "*.wma",
    "*.mp4",
    "*.mov",
    "*.mkv",
    "*.webm",
)


TELUGU_VOWELS = {
    "అ": "a",
    "ఆ": "aa",
    "ఇ": "i",
    "ఈ": "ee",
    "ఉ": "u",
    "ఊ": "oo",
    "ఋ": "ru",
    "ౠ": "ru",
    "ఎ": "e",
    "ఏ": "e",
    "ఐ": "ai",
    "ఒ": "o",
    "ఓ": "o",
    "ఔ": "au",
}

TELUGU_CONSONANTS = {
    "క": "k",
    "ఖ": "kh",
    "గ": "g",
    "ఘ": "gh",
    "ఙ": "ng",
    "చ": "ch",
    "ఛ": "chh",
    "జ": "j",
    "ఝ": "jh",
    "ఞ": "ny",
    "ట": "t",
    "ఠ": "th",
    "డ": "d",
    "ఢ": "dh",
    "ణ": "n",
    "త": "t",
    "థ": "th",
    "ద": "d",
    "ధ": "dh",
    "న": "n",
    "ప": "p",
    "ఫ": "ph",
    "బ": "b",
    "భ": "bh",
    "మ": "m",
    "య": "y",
    "ర": "r",
    "ఱ": "r",
    "ల": "l",
    "ళ": "l",
    "వ": "v",
    "శ": "sh",
    "ష": "sh",
    "స": "s",
    "హ": "h",
}

TELUGU_MATRAS = {
    "ా": "aa",
    "ి": "i",
    "ీ": "ee",
    "ు": "u",
    "ూ": "oo",
    "ృ": "ru",
    "ౄ": "ru",
    "ె": "e",
    "ే": "e",
    "ై": "ai",
    "ొ": "o",
    "ో": "o",
    "ౌ": "au",
}

TELUGU_DIGITS = str.maketrans("౦౧౨౩౪౫౬౭౮౯", "0123456789")
VIRAMA = "్"
ANUSVARA = "ం"
VISARGA = "ః"
CHANDRABINDU = "ఁ"

# Consonants before which anusvara naturally sounds like 'n' in Telugu/Tenglish
_NASAL_N_NEXT = set("కఖగఘచఛజఝటఠడఢతథదధనణ")


def telugu_to_tenglish(text: str) -> str:
    """Transliterate Telugu script to readable Tenglish, keeping English text intact."""
    out = []
    n = len(text)
    i = 0

    while i < n:
        ch = text[i]

        if ch in TELUGU_VOWELS:
            out.append(TELUGU_VOWELS[ch])
            i += 1
        elif ch in TELUGU_CONSONANTS:
            base = TELUGU_CONSONANTS[ch]
            next_ch = text[i + 1] if i + 1 < n else ""
            if next_ch == VIRAMA:
                out.append(base)
                i += 2
            elif next_ch in TELUGU_MATRAS:
                matra = TELUGU_MATRAS[next_ch]
                # Use softer trailing 'a' for long aa at the end of a word
                if next_ch == "ా" and (i + 2 >= n or not ("\u0c00" <= text[i + 2] <= "\u0c7f")):
                    matra = "a"
                out.append(base + matra)
                i += 2
            else:
                out.append(base + "a")
                i += 1
        elif ch == ANUSVARA or ch == CHANDRABINDU:
            next_ch = text[i + 1] if i + 1 < n else ""
            out.append("n" if next_ch in _NASAL_N_NEXT else "m")
            i += 1
        elif ch == VISARGA:
            out.append("h")
            i += 1
        elif ch == VIRAMA:
            i += 1
        else:
            out.append(ch.translate(TELUGU_DIGITS))
            i += 1

    return "".join(out)


def run_transcription(
    model: WhisperModel,
    audio_path: Path,
    task: str,
    language: str | None,
    label: str,
    transliterate: bool = False,
) -> tuple[list[dict], list[str], object]:
    """Run Whisper with timestamps and optionally transliterate Telugu script to Tenglish."""
    print(f"\n--- Generating {label} transcript ---")
    segments, info = model.transcribe(
        str(audio_path),
        task=task,
        word_timestamps=True,
        language=language,
    )

    words = []
    lines = []
    for seg in segments:
        text = seg.text.strip()
        if transliterate:
            text = telugu_to_tenglish(text)
        line = f"[{seg.start:.2f} - {seg.end:.2f}] {text}"
        lines.append(line)
        print(line)
        for w in seg.words or []:
            word_text = w.word.strip()
            if transliterate:
                word_text = telugu_to_tenglish(word_text)
            words.append(
                {
                    "word": word_text,
                    "start": round(w.start, 2),
                    "end": round(w.end, 2),
                }
            )

    return words, lines, info


def save_outputs(out_dir: Path, prefix: str, words: list[dict], lines: list[str]) -> tuple[Path, Path]:
    words_file = out_dir / f"{prefix}-word-timings.json"
    transcript_file = out_dir / f"{prefix}-transcript.txt"
    words_file.write_text(json.dumps(words, indent=2, ensure_ascii=False), encoding="utf-8")
    transcript_file.write_text("\n".join(lines), encoding="utf-8")
    return transcript_file, words_file


def pick_audio_file() -> Path:
    """Open a local file picker dialog, falling back to terminal input."""
    try:
        import tkinter as tk
        from tkinter import filedialog

        root = tk.Tk()
        root.withdraw()
        root.attributes("-topmost", True)
        selected = filedialog.askopenfilename(
            title="Select an audio file to transcribe",
            filetypes=[
                ("Audio / Video files", " ".join(AUDIO_EXTENSIONS)),
                ("All files", "*.*"),
            ],
        )
        root.destroy()
        if selected:
            return Path(selected).expanduser().resolve()
    except Exception:
        pass

    raw_path = input("Enter or drag-and-drop your audio file path: ").strip()
    # Strip surrounding quotes added by drag-and-drop in terminals
    raw_path = raw_path.strip("'\"")
    if not raw_path:
        sys.exit("No audio file selected.")
    return Path(raw_path).expanduser().resolve()


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Transcribe a local audio file with segment and word timestamps."
    )
    parser.add_argument(
        "audio",
        nargs="?",
        help="Path to the audio file. If omitted, a file picker will open.",
    )
    parser.add_argument(
        "--model",
        default="small",
        help="Whisper model size (tiny, base, small, medium, large-v3). Default: small",
    )
    parser.add_argument(
        "--language",
        default="auto",
        help="Source language code (e.g. te, en) or 'auto' to detect. Default: auto",
    )
    default_out_dir = Path(__file__).resolve().parent / "output"
    parser.add_argument(
        "--out-dir",
        default=str(default_out_dir),
        help="Directory to save output files. Default: transcriber/output",
    )
    args = parser.parse_args()

    audio_path = (
        Path(args.audio).expanduser().resolve() if args.audio else pick_audio_file()
    )
    if not audio_path.is_file():
        sys.exit(f"File not found: {audio_path}")

    out_dir = Path(args.out_dir).expanduser().resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    language = None if args.language.lower() == "auto" else args.language

    print(f"Loading model '{args.model}'...")
    model = WhisperModel(args.model, device="cpu", compute_type="int8")

    print(f"Transcribing: {audio_path}")

    # 1) Original speech transcribed, converting any Telugu script to Tenglish
    teng_words, teng_lines, info = run_transcription(
        model,
        audio_path,
        task="transcribe",
        language=language,
        label="Tenglish",
        transliterate=True,
    )
    teng_txt, teng_json = save_outputs(out_dir, "tenglish", teng_words, teng_lines)

    # 2) English translation (reuse first pass if source audio is already English)
    detected_lang = language or info.language
    if detected_lang == "en":
        eng_words, eng_lines = teng_words, teng_lines
        print("\nSource audio is already English; reusing transcript for English output.")
    else:
        eng_words, eng_lines, _ = run_transcription(
            model,
            audio_path,
            task="translate",
            language=detected_lang,
            label="English",
            transliterate=False,
        )
    eng_txt, eng_json = save_outputs(out_dir, "english", eng_words, eng_lines)

    print(
        f"\nDone! Detected language: {info.language} "
        f"({info.language_probability:.0%})"
    )
    print(f"English transcript   : {eng_txt}")
    print(f"English word timings : {eng_json}")
    print(f"Tenglish transcript  : {teng_txt}")
    print(f"Tenglish word timings: {teng_json}")


if __name__ == "__main__":
    main()
