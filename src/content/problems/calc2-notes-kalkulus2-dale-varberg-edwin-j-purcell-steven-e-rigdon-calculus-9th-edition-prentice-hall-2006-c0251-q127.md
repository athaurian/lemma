---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 21
question_label: "4.5 Exercise 21"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q127.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$H(z) = \sin z$; $[-\pi,\pi]$

## Hint

The average of $\sin z$ over a full period is $0$.

## Solution

$$\bar H = \frac{1}{2\pi}\int_{-\pi}^{\pi}\sin z\,dz = \frac{1}{2\pi}\left[-\cos z\right]_{-\pi}^{\pi} = 0.$$
Solve $\sin c = 0$ in $(-\pi,\pi)$: $\boxed{c = 0}$ (the endpoints $\pm\pi$ also give $\sin = 0$ but are not interior points).
