---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q177"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 11
question_label: "4.6 Exercise 11"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q177.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_1^3 \frac{1}{x}\,dx$$

## Hint

Use $|E_n| \le \frac{(b-a)h^2M}{12}$ with $h = \frac{2}{n}$ and $M = \max|f''|$ on $[1,3]$.

## Solution

Here $f(x) = 1/x$, so $f''(x) = \frac{2}{x^3}$, whose maximum on $[1,3]$ is $M = 2$ (at $x = 1$). With $h = \frac{2}{n}$ the Trapezoidal error satisfies
$$|E_n| \le \frac{(b-a)h^2M}{12} = \frac{2\cdot\frac{4}{n^2}\cdot 2}{12} = \frac{4}{3n^2}.$$
Require $\frac{4}{3n^2} \le 0.01$: $n^2 \ge \frac{400}{3} \approx 133.3$, so the smallest choice is $n = 12$.

With $n = 12$ and $h = 1/6$:
$$T_{12} \approx \boxed{1.100664}.$$ (The exact value is $\ln 3 \approx 1.098612$, so the error is indeed under $0.01$.)
