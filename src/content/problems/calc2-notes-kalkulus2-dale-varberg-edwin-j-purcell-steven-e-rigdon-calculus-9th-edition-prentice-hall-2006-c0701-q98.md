---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q98"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "13.6 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q98.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Joe's house has a rectangular base with a gable roof, and Alex's house has the same base with a pyramid-type roof (see Figure 11). The slopes of all parts of both roofs are the same. Whose roof has the smaller area?

## Hint

Take a base $2p\times 2q$ ($p\ge q$) and roof height $h$. The gable has area $4p\sqrt{h^2+q^2}$, the pyramid $2p\sqrt{h^2+q^2}+2q\sqrt{h^2+p^2}$ (ridge of the gable along the long side).

## Solution

Let the base be $2p\times 2q$ with $p\ge q$ and let the roofs have height $h$. The gable roof (ridge along the side of length $2p$) consists of two rectangles of area $2p\sqrt{h^2+q^2}$ each: $$A_{\text{gable}} = 4p\sqrt{h^2+q^2}.$$ The pyramid roof has two triangular faces with base $2p$ and slant height $\sqrt{h^2+q^2}$ and two with base $2q$ and slant height $\sqrt{h^2+p^2}$: $$A_{\text{pyr}} = 2p\sqrt{h^2+q^2}+2q\sqrt{h^2+p^2}.$$ Comparing, $$A_{\text{gable}}-A_{\text{pyr}} = 2p\sqrt{h^2+q^2}-2q\sqrt{h^2+p^2} > 0 \iff p^2(h^2+q^2) > q^2(h^2+p^2) \iff h^2(p^2-q^2) > 0,$$ which holds for $p>q$. Hence $\boxed{\text{Alex's pyramid roof has the smaller area}}$ (the two are equal when the base is a square).
