---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 23
question_label: "4.5 Exercise 23"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$R(v) = v^2-v$; $[0,2]$

## Hint

Average first: $\frac12\int_0^2(v^2-v)\,dv$; then solve $c^2-c = \bar R$.

## Solution

$$\bar R = \frac12\int_0^2(v^2-v)\,dv = \frac12\left[\frac{v^3}{3}-\frac{v^2}{2}\right]_0^2 = \frac12\left(\frac83-2\right) = \frac13.$$
Solve $c^2-c = \frac13$, i.e. $3c^2-3c-1 = 0$: $c = \frac{3\pm\sqrt{21}}{6}$. Only $\boxed{c = \frac{3+\sqrt{21}}{6}\approx 1.264}$ lies in $[0,2]$ (the other root is negative).
