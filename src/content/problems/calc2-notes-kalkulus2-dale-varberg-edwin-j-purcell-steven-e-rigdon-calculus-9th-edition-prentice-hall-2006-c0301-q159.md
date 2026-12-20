---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q159.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Find the value of $k$ that makes $f(x) = kx^2(5 - x)^2$, $0 \le x \le 5$, a valid PDF.

## Hint

Expand $x^2(5-x)^2$ or use the symmetry about $5/2$, then integrate over $[0,5]$ and set $k$ times the result equal to 1.

## Solution

Expand the integrand:
$$x^2(5 - x)^2 = x^2(25 - 10x + x^2) = 25x^2 - 10x^3 + x^4.$$
Then
$$\int_0^5 (25x^2 - 10x^3 + x^4)\,dx = \frac{25\cdot125}{3} - \frac{10\cdot625}{4} + \frac{3125}{5} = \frac{3125}{3} - \frac{3125}{2} + 625 = \frac{625}{6}.$$
So
$$k\cdot\frac{625}{6} = 1 \quad \Rightarrow \quad k = \frac{6}{625}.$$
The function is nonnegative on $[0, 5]$ for this $k$, so it is a valid PDF.

$$\boxed{k = \frac{6}{625}}$$
