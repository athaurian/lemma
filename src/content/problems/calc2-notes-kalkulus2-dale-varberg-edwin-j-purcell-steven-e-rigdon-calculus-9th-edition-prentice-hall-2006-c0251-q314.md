---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 34
question_label: "5.1 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q314.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 280)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the curve $y = 1/x^2$ for $1 \le x \le 6$.

(a) Calculate the area under this curve.

(b) Determine $c$ so that the line $x = c$ bisects the area of part (a).

(c) Determine $d$ so that the line $y = d$ bisects the area of part (a).

## Hint

$\int_1^6 x^{-2}dx = \frac56$. For (b) require $\int_1^c x^{-2}dx = \frac{5}{12}$. For (c) require the area below the line $y=d$ and above the curve, $\int_{1/\sqrt d}^{6}\left(d-\frac{1}{x^2}\right)dx$, to equal $\frac{5}{12}$.

## Solution

(a) $$A = \int_1^6 \frac{dx}{x^2} = \left[-\frac1x\right]_1^6 = 1-\frac16 = \boxed{\frac56}.$$

(b) We need $\int_1^c x^{-2}dx = \frac{5}{12}$: $1-\frac1c = \frac{5}{12}$, so $\frac1c = \frac{7}{12}$ and $\boxed{c = \frac{12}{7}}$.

(c) For $d < 1$ the curve falls below $y = d$ after $x = 1/\sqrt d$. The area between the curve and the line $y = d$ on that right-hand piece must be $\frac{5}{12}$:
$$\int_{1/\sqrt d}^{6}\left(d-\frac{1}{x^2}\right)dx = d\left(6-\frac{1}{\sqrt d}\right)-\left(\sqrt d-\frac16\right) = 6d-2\sqrt d+\frac16 = \frac{5}{12}.$$
So $6d-2\sqrt d = \frac14$. With $u = \sqrt d$: $24u^2-8u-1 = 0$, giving $u = \frac{2+\sqrt{10}}{12}$ and thus
$$\boxed{d = \frac{7+2\sqrt{10}}{72}}\approx 0.185.$$
