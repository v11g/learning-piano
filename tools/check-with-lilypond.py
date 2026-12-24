"""Đối chiếu bộ đọc nốt của ứng dụng với LilyPond. Cần: pip install lilypond mido
Chạy: python3 tools/check-with-lilypond.py"""

import json, subprocess, tempfile, pathlib, re, lilypond, mido

ROOT = pathlib.Path(__file__).resolve().parent.parent
JS = """import {PIECES} from './js/course/pieces.js'; import {buildScore,QUARTER} from './js/practice/score.js';
console.log(JSON.stringify(PIECES.map(p=>({...p,steps:buildScore(p).steps.map(s=>[s.start/QUARTER,[...new Set(s.notes.map(n=>n.midi))].sort((a,b)=>a-b)])}))))"""
pieces = json.loads(
    subprocess.run(
        ["node", "--input-type=module", "-e", JS], cwd=ROOT, capture_output=True, text=True, check=True
    ).stdout
)
def key(name):
    """Tên giọng của ứng dụng (Bb, F#m) sang LilyPond."""
    minor = name.endswith("m")
    note = name[0].lower() + {"#": "is", "b": "es"}.get(name[1:2], "")
    note = {"ees": "es", "aes": "as"}.get(note, note)
    return note + (r" \minor" if minor else r" \major")

bad = 0
with tempfile.TemporaryDirectory() as d:
    d = pathlib.Path(d)
    out = r'\version "2.24.0"' + "\n"
    for i, p in enumerate(pieces):
        voices = ""
        for h, default in (("R", 4), ("R2", 4), ("L", 3), ("L2", 3)):
            if h not in p:
                continue
            o = p.get("octave" + h, p.get("octave" + h[0], default))
            mark = "'" * (o - 3) if o >= 3 else "," * (3 - o)
            body = re.sub(r"\\t(?![a-z])", lambda _: r"\tuplet 3/2", p[h])
            body = re.sub(r"\\d(?![a-z])", lambda _: r"\tuplet 2/3", body)
            body = "{ %s }" % body if p.get("absolute") else r"\relative c%s { %s }" % (mark, body)
            voices += r"\new Staff { \time %s \key %s %s }" % (p["time"], key(p["key"]), body)
        out += (
            r'\book { \bookOutputName "p%d" \score { << %s >> \midi { \tempo 4 = 60 } } }' % (i, voices)
            + "\n"
        )
    (d / "a.ly").write_text(out)
    r = subprocess.run([str(lilypond.executable()), "-s", "a.ly"], cwd=d, capture_output=True, text=True)
    if r.stderr.strip():
        print(r.stderr[:2000])
    for i, p in enumerate(pieces):
        m = mido.MidiFile(d / f"p{i}.midi")
        on = {}
        for t in m.tracks:
            now = 0
            for e in t:
                now += e.time
                if e.type == "note_on" and e.velocity:
                    on.setdefault(round(now / m.ticks_per_beat * 96), set()).add(e.note)
        a = [(k, sorted(v)) for k, v in sorted(on.items())]
        b = [(round(s * 96), n) for s, n in p["steps"]]
        if a != b:
            bad += 1
            k = next((k for k, (x, y) in enumerate(zip(a, b)) if x != y), min(len(a), len(b)))
            print("KHÁC", p["id"], len(a), len(b), a[k : k + 2], b[k : k + 2])
print(f"{len(pieces)-bad}/{len(pieces)} bài khớp hoàn toàn với LilyPond")
