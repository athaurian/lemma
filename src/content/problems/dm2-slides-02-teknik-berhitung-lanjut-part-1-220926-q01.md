---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 1
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
---

## Problem

Berapa banyak kemungkinan plat nomor kendaraan DKI Jakarta yang dapat dibuat?

## Hint

A DKI plate is one region code, a 1-to-4 digit number without a leading zero, and 1-to-3 letters. Count each block and multiply.

## Solution

The plate has the form $B$ - digits - letters, with digits $0$-$9$ and letters $A$-$Z$.

Digit combinations (1 to 4 digits, leading digit nonzero):
$$9 + 9\cdot 10 + 9\cdot 10^2 + 9\cdot 10^3 = 9 + 90 + 900 + 9000 = 9999.$$

Letter combinations (1 to 3 letters):
$$26 + 26^2 + 26^3 = 26 + 676 + 17576 = 18278.$$

The region code is fixed ($B$, 1 possibility), so by the multiplication rule:
$$1 \times 9999 \times 18278 = 182{,}761{,}722.$$

So $\boxed{182{,}761{,}722}$ plates can be formed.