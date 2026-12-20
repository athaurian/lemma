---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q075"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 14
question_label: "14.5 Exercise 14"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q075.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

Find the mass of the surface $z = 1 - (x^2 + y^2)/2$ over $0 \le x \le 1$, $0 \le y \le 1$, if $\delta(x, y, z) = kxy$.

## Hint

$dS = \sqrt{1 + x^2 + y^2}\,dA$. Integrate first in $x$, with $u = 1 + y^2 + x^2$.

## Solution

Here $z_x = -x$, $z_y = -y$, so $dS = \sqrt{1 + x^2 + y^2}\,dA$. Hence
$$m = k\int_0^1\int_0^1 xy\sqrt{1 + x^2 + y^2}\,dx\,dy.$$
The inner integral is
$$\int_0^1 x\sqrt{1 + y^2 + x^2}\,dx = \frac{(2 + y^2)^{3/2} - (1 + y^2)^{3/2}}{3}.$$
So
$$m = \frac{k}{3}\int_0^1 y\left[(2 + y^2)^{3/2} - (1 + y^2)^{3/2}\right]dy = \frac{k}{3}\cdot\frac{1}{5}\left[(3)^{5/2} - 2(2)^{5/2} + 1\right] = \boxed{\frac{k\left(9\sqrt{3} - 8\sqrt{2} + 1\right)}{15}}.
