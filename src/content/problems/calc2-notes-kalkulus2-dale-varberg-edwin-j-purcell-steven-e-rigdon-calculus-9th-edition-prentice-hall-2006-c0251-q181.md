---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q181"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 15
question_label: "4.6 Exercise 15"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q181.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_1^3 \frac{1}{x}\,dx$$

## Hint

For the Parabolic Rule $|E_n| \le \frac{(b-a)h^4M}{180}$ with $M = \max|f^{(4)}|$, and $n$ must be even.

## Solution

Here $f(x) = 1/x$ and $f^{(4)}(x) = \frac{24}{x^5}$, so $M = 24$ on $[1,3]$. With $h = \frac{2}{n}$,
$$|E_n| \le \frac{2\cdot\frac{16}{n^4}\cdot 24}{180} = \frac{64}{15n^4}.$$
Require $\frac{64}{15n^4} \le 0.01$: $n^4 \ge 426.7$, so $n \ge 4.55$. The Parabolic Rule needs $n$ even, so $n = 6$.

With $n = 6$ and $h = 1/3$:
$$S_6 \approx \boxed{1.098942}.$$ (The exact value is $\ln 3 \approx 1.098612$.)
