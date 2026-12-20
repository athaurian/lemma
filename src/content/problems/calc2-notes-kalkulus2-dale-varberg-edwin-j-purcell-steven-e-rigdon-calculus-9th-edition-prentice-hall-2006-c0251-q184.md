---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q184"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 18
question_label: "4.6 Exercise 18"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the Parabolic Rule is exact for any cubic polynomial in two different ways.

(a) By direct calculation.

(b) By showing that $E_n = 0$.

## Hint

For (a) do the calculation for $f(x) = Ax^3 + Bx^2 + Cx + D$ on one panel $[m-h, m+h]$ and use the result of Problem 17 for the quadratic part. For (b) use $E_n = -\frac{(b-a)h^4}{180}f^{(4)}(\xi)$.

## Solution

(a) Let $f(x) = Ax^3 + Bx^2 + Cx + D$ on a panel $[m-h, m+h]$. The quadratic part $Bx^2 + Cx + D$ is handled exactly by the Parabolic Rule by Problem 17, so it remains to check the cubic term $Ax^3$.

For the integral,
$$\int_{m-h}^{m+h} Ax^3\,dx = \frac{A}{4}\left[(m+h)^4 - (m-h)^4\right] = \frac{A}{4}(8m^3h + 8mh^3) = 2Am^3h + 2Amh^3.$$
For the Parabolic Rule,
$$\frac{h}{3}A\left[(m-h)^3 + 4m^3 + (m+h)^3\right] = \frac{h}{3}A\left[2m^3 + 6mh^2 + 4m^3\right] = \frac{h}{3}A(6m^3 + 6mh^2) = 2Am^3h + 2Amh^3.$$
The two agree, so the Parabolic Rule integrates every cubic exactly.

(b) The error formula for the Parabolic Rule is
$$E_n = -\frac{(b-a)h^4}{180}f^{(4)}(\xi)$$
for some $\xi$ in $[a,b]$. For a cubic polynomial $f^{(4)} = 0$, hence $E_n = 0$ and the rule is exact. $\blacksquare$
