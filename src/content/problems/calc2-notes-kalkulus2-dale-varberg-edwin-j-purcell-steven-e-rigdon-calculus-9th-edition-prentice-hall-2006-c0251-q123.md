---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q123"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 17
question_label: "4.5 Exercise 17"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q123.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 258)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-28, find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$f(x) = 1-x^2$; $[-4,3]$

## Hint

Compute the average first, then solve $1-c^2 = \bar f$.

## Solution

$$\bar f = \frac17\int_{-4}^{3}(1-x^2)\,dx = \frac17\left[x-\frac{x^3}{3}\right]_{-4}^{3} = \frac17\left(\left(3-9\right)-\left(-4+\frac{64}{3}\right)\right) = -\frac{10}{3}.$$
Solve $1-c^2 = -\frac{10}{3}$: $c^2 = \frac{13}{3}$, so $\boxed{c = \pm\sqrt{13/3}}$ (approximately $\pm2.08$), both in $[-4,3]$.
