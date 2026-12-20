---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q121"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 15
question_label: "4.5 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q121.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$f(x) = \sqrt{x+1}$; $[0,3]$

## Hint

The average is $\frac13\int_0^3\sqrt{x+1}\,dx$, then solve $\sqrt{c+1} = \bar f$.

## Solution

$$\bar f = \frac13\int_0^3\sqrt{x+1}\,dx = \frac13\cdot\frac23\left[(x+1)^{3/2}\right]_0^3 = \frac29(8-1) = \frac{14}{9}.$$
Solve $\sqrt{c+1} = \frac{14}{9}$: $c+1 = \frac{196}{81}$, so $\boxed{c = \frac{115}{81}}$ (which lies in $[0,3]$).
