"""Khắc mọi bản nhạc trong ứng dụng thành một tệp PDF để in, từ chính js/course/pieces.js.
Cần: pip install lilypond pymupdf fonttools brotli
Chạy: python3 tools/make-sheets.py
Kết quả: sheets/ban-nhac-tap-piano.pdf và js/course/sheet-pages.js (số trang của từng bài).
"""

import json
import pathlib
import subprocess
import tempfile

import lilypond
import pymupdf
from fontTools.merge import Merger
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDF = ROOT / "sheets/ban-nhac-tap-piano.pdf"
JS = """
import { BRANCHES, STAGES, lessonById } from './js/course/course.js';
import { pieceById } from './js/course/pieces.js';
import { buildScore } from './js/practice/score.js';
const order = [undefined, ...BRANCHES.map((b) => b.id)];
const title = (s) => (s.branch ? `${BRANCHES.find((b) => b.id === s.branch).title}: ${s.title[0].toLowerCase()}${s.title.slice(1)}` : s.title);
console.log(JSON.stringify(order.flatMap((b) => STAGES.filter((s) => s.branch === b)).map((s) => ({ title: title(s), lessons: s.lessons.map((l) => ({
  id: l.id, number: lessonById(l.id).number, title: l.title,
  pieces: l.play.map(([id]) => { const p = pieceById(id); const sc = buildScore(p);
    return { ...p, compound: sc.compound, bars: sc.measures.length, half: sc.unit === 2 }; }) })) }))));
"""
KEY = {"C": r"c \major", "G": r"g \major", "F": r"f \major", "D": r"d \major", "Am": r"a \minor", "Gm": r"g \minor"}

# Không bài nào dài quá một trang, nên không ngắt trang giữa bài
KEEP = r"\layout { \context { \Score \override NonMusicalPaperColumn.page-break-permission = ##f } }"


def fonts(folder):
    """Ghép các phần của phông Be Vietnam Pro thành TTF cho LilyPond."""
    for weight, style in ((400, "Regular"), (800, "Bold")):
        parts = []
        for part in ("latin", "vietnamese"):
            font = TTFont(ROOT / f"vendor/fonts/be-vietnam-pro-{part}-{weight}-normal.woff2")
            font.flavor = None
            path = folder / f"{part}{weight}.ttf"
            font.save(path)
            parts.append(str(path))
        merged = Merger().merge(parts)
        for record in merged["name"].names:
            text = {1: "BVP Sheet", 2: style, 4: f"BVP Sheet {style}", 6: f"BVPSheet-{style}", 16: "BVP Sheet", 17: style}.get(record.nameID)
            if text:
                merged["name"].setName(text, record.nameID, record.platformID, record.platEncID, record.langID)
        merged["OS/2"].usWeightClass = 700 if weight == 800 else 400
        merged["OS/2"].fsSelection = 0x20 if weight == 800 else 0x40
        merged["head"].macStyle = 1 if weight == 800 else 0
        (folder / "fonts").mkdir(exist_ok=True)
        merged.save(folder / f"fonts/BVPSheet-{style}.ttf")


def quote(text):
    return '"' + text.replace('"', r"\"") + '"'


def staff(piece, hand):
    if hand not in piece:
        return ""
    octave = piece.get("octave" + hand, 4 if hand == "R" else 3)
    mark = "'" * (octave - 3) if octave >= 3 else "," * (3 - octave)
    body = piece[hand].replace(r"\t", r"\tuplet 3/2")
    music = "{ %s }" % body if piece.get("absolute") else r"\relative c%s { %s }" % (mark, body)
    side = "UP" if hand == "R" else "DOWN"
    clef = "treble" if hand == "R" else "bass"
    pickup = {1: r"\partial 4", 0.5: r"\partial 8"}.get(piece.get("pickup"), "")
    return r"""\new Staff { \set fingeringOrientations = #'(%s) \override Fingering.direction = #%s
      \clef %s \key %s \time %s %s %s \bar "|." }""" % (
        "up" if hand == "R" else "down", side, clef, KEY[piece["key"]], piece["time"], pickup, music)


def chord_line(piece):
    if "chords" not in piece:
        return ""
    beats, unit = map(int, piece["time"].split("/"))
    items = []
    for bar in piece["chords"].split("|"):
        names = bar.split()
        for name in names:
            items.append(f"{quote(name)}{unit}*{beats}/{len(names)}")
    return r"\new Lyrics \lyricmode { \override LyricText.self-alignment-X = #LEFT \override LyricText.font-series = #'bold %s }" % " ".join(items)


def tempo(piece):
    if piece["compound"]:
        return r"\tempo 4. = %d" % piece["tempo"]
    unit = piece["time"].split("/")[1]
    return r"\tempo %s = %d" % (unit, piece["tempo"])


def contents(stages):
    """Mục lục hai cột trên một trang."""

    def column(part):
        rows = []
        for stage in part:
            rows.append(r"\vspace #0.5 \bold \fontsize #0 %s \vspace #0.1" % quote(stage["title"]))
            for lesson in stage["lessons"]:
                for piece in lesson["pieces"]:
                    text = quote(f"{lesson['number']}. {piece['title']}")
                    rows.append(r"""\fontsize #-2.5 \fill-with-pattern #1 #RIGHT . %s \page-ref #'%s "00" "?" """ % (text, piece["id"]))
        return r"\override #'(line-width . 45) \override #'(baseline-skip . 2.6) \column { %s }" % "\n".join(rows)

    size = [1.5 + sum(len(lesson["pieces"]) for lesson in stage["lessons"]) for stage in stages]
    cut = min(range(1, len(stages)), key=lambda i: abs(sum(size[:i]) - sum(size[i:])))
    return r"\markup \fill-line { %s %s }" % (column(stages[:cut]), column(stages[cut:])) + "\n\\pageBreak"


def build(stages):
    out = [r"""\version "2.24.0"
#(ly:font-config-add-directory "fonts")
#(set-global-staff-size 21)
\paper {
  #(set-paper-size "a4")
  #(define fonts (set-global-fonts #:roman "BVP Sheet" #:sans "BVP Sheet" #:typewriter "BVP Sheet" #:factor (/ staff-height pt 20)))
  top-margin = 13\mm bottom-margin = 12\mm left-margin = 16\mm right-margin = 14\mm
  indent = 0 ragged-last = ##f ragged-last-bottom = ##t ragged-bottom = ##f
  score-markup-spacing = #'((basic-distance . 17) (minimum-distance . 14) (padding . 4) (stretchability . 12))
  markup-system-spacing = #'((basic-distance . 10) (minimum-distance . 8) (padding . 1.6) (stretchability . 2))
  system-system-spacing = #'((basic-distance . 17) (minimum-distance . 13) (padding . 3.5) (stretchability . 12))
  last-bottom-spacing = #'((basic-distance . 9) (minimum-distance . 8) (padding . 6) (stretchability . 4))
  markup-markup-spacing = #'((basic-distance . 1) (padding . 0.35) (stretchability . 0))
  oddHeaderMarkup = \markup \null
  evenHeaderMarkup = \markup \null
  oddFooterMarkup = \markup \fill-line { \fontsize #-2 "Tập piano" \fontsize #-1 \if \should-print-page-number \fromproperty #'page:page-number-string }
  evenFooterMarkup = \oddFooterMarkup
  print-first-page-number = ##f
  scoreTitleMarkup = \markup \column {
    \fontsize #-1.5 \fromproperty #'header:lesson
    \fill-line { \bold \fontsize #2 \fromproperty #'header:piece \fontsize #-1.5 \fromproperty #'header:opus }
  }
}
\layout {
  \context { \Score \override BarNumber.font-size = #-3 \override MetronomeMark.font-size = #-2
    \override SpacingSpanner.common-shortest-duration = #(ly:make-moment 1/8) \omit SystemStartBar }
  \context { \Staff \numericTimeSignature \override Fingering.font-size = #-5 \override Fingering.add-stem-support = ##t \override Fingering.staff-padding = #0.6 }
  \context { \PianoStaff \override StaffGrouper.staff-staff-spacing = #'((basic-distance . 11) (minimum-distance . 10) (padding . 1.8) (stretchability . 3)) }
  \context { \Lyrics \override VerticalAxisGroup.staff-affinity = #DOWN \override VerticalAxisGroup.nonstaff-relatedstaff-spacing = #'((basic-distance . 7.5) (minimum-distance . 6) (padding . 2.2)) }
  \context { \Voice \override TupletBracket.bracket-visibility = ##f }
}
\header { tagline = ##f }
\markup \column { \vspace #1 \bold \fontsize #8 "Tập piano" \vspace #0.2 \fontsize #1 "Bản nhạc của mọi bài trong ứng dụng: phần nền tảng, nhánh Đệm hát, nhánh Cổ điển." \vspace #0.4
  \fontsize #-1 "Số nhỏ cạnh nốt là số ngón. Tốc độ ghi ở đầu bài là tốc độ gốc, tập chậm hơn là bình thường." \vspace #0.6 }
"""]
    out.append(contents(stages))
    for stage in stages:
        for lesson in stage["lessons"]:
            for piece in lesson["pieces"]:
                both = "R" in piece and "L" in piece
                body = staff(piece, "R") + staff(piece, "L")
                music = r"\new PianoStaff << %s %s >>" % (chord_line(piece), body) if both else "<< %s %s >>" % (chord_line(piece), body)
                music = music.replace(r"\clef", tempo(piece) + r" \clef", 1)
                out.append(r"\label #'%s" % piece["id"])
                out.append(r"\score { %s %s \header { lesson = %s piece = %s opus = %s } }" % (
                    music, KEEP, quote(f"Bài {lesson['number']}: {lesson['title']}"), quote(piece["title"]), quote(piece.get("source", ""))))
    return "\n".join(out)


def main():
    stages = json.loads(subprocess.run(["node", "--input-type=module", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    with tempfile.TemporaryDirectory() as name:
        folder = pathlib.Path(name)
        fonts(folder)
        (folder / "book.ly").write_text(build(stages))
        run = subprocess.run([str(lilypond.executable()), "-s", "-dno-point-and-click", "book.ly"], cwd=folder, capture_output=True, text=True)
        print(run.stderr[-3000:])
        document = pymupdf.open(folder / "book.pdf")
        document.set_metadata({"title": "Tập piano: bản nhạc", "author": ""})
        PDF.parent.mkdir(exist_ok=True)
        document.save(PDF, garbage=4, deflate=True)
    pages = {}
    texts = [" ".join(page.get_text().split()) for page in document]
    start = 2  # trang đầu là mục lục
    for stage in stages:
        for lesson in stage["lessons"]:
            for piece in lesson["pieces"]:
                page = next(i for i in range(start, len(texts) + 1) if f"Bài {lesson['number']}: {lesson['title']} {piece['title']}" in texts[i - 1])
                pages[piece["id"]] = page
                start = page
    (ROOT / "js/course/sheet-pages.js").write_text(
        "/** Trang của từng bài trong sheets/ban-nhac-tap-piano.pdf. Do tools/make-sheets.py ghi. */\nexport const SHEETS = \"sheets/ban-nhac-tap-piano.pdf\";\nexport const SHEET_PAGES = " + json.dumps(pages, indent=2) + ";\n")
    print(len(document), "trang,", len(pages), "bài,", PDF.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
