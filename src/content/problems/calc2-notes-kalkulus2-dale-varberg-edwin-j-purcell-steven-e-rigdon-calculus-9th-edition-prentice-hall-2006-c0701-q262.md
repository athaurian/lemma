---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q262"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "Chapter 14 Review Preview Problem 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q262.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integrals in Problems 17-22.

$$\int_0^{\pi} \sin t\cos t\,dt$$

## Hint

Substitute $u = \sin t$ or notice that $\sin t\cos t = \frac{1}{2}\sin 2t$.

## Solution

With $u = \sin t$, $du = \cos t\,dt$:

$$\int_0^{\pi}\sin t\cos t\,dt = \left[\frac{\sin^2 t}{2}\right]_0^{\pi} = 0.$$

The positive part on $(0,\pi/2)$ and the negative part on $(\pi/2,\pi)$ cancel by symmetry about $t = \pi/2$.
