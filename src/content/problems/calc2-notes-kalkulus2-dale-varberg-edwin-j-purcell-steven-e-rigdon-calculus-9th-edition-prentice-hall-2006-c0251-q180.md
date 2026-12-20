---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q180"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 14
question_label: "4.6 Exercise 14"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q180.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_1^3 \sqrt{x+1}\,dx$$

## Hint

$f''(x) = -\frac{1}{4(x+1)^{3/2}}$, largest in absolute value at $x = 1$.

## Solution

Here $f(x) = \sqrt{x+1}$, so $f''(x) = -\frac{1}{4(x+1)^{3/2}}$ and $M = |f''(1)| = \frac{1}{8\sqrt 2} \approx 0.0884$. With $h = \frac{2}{n}$,
$$|E_n| \le \frac{2\cdot\frac{4}{n^2}\cdot\frac{1}{8\sqrt 2}}{12} = \frac{1}{12\sqrt 2\,n^2} \approx \frac{0.0589}{n^2}.$$
Require $\frac{0.0589}{n^2} \le 0.01$: $n^2 \ge 5.89$, so the smallest choice is $n = 3$.

With $n = 3$ and $h = 2/3$:
$$T_3 \approx \boxed{3.443895}.$$ (The exact value is $\frac{2}{3}(8 - 2\sqrt 2) \approx 3.447715$.)
