---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 14
question_label: "4.5 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-14, find the average value of the function on the given interval.

$G(v) = \dfrac{\sin v\cos v}{\sqrt{1+\cos^2 v}}$; $[0,\pi/2]$

## Hint

Substitute $u = 1+\cos^2v$, so $du = -2\cos v\sin v\,dv$.

## Solution

With $u = 1+\cos^2v$, $du = -2\sin v\cos v\,dv$:
$$\bar G = \frac{2}{\pi}\int_0^{\pi/2}\frac{\sin v\cos v}{\sqrt{1+\cos^2v}}\,dv = \frac{2}{\pi}\cdot\frac12\int_1^2 u^{-1/2}\,du = \frac{1}{\pi}\left[2\sqrt u\right]_1^2 = \boxed{\frac{2}{\pi}(\sqrt2-1)}.$$
