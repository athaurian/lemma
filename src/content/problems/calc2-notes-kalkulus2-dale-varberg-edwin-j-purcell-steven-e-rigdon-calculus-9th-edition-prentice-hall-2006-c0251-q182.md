---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q182"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.6 - Numerical Integration"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 16
question_label: "4.6 Exercise 16"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q182.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_4^8 \sqrt{x+1}\,dx$$

## Hint

$f^{(4)}(x) = -\frac{15}{16}(x+1)^{-7/2}$ is largest in absolute value at $x = 4$.

## Solution

Here $f(x) = \sqrt{x+1}$ and $f^{(4)}(x) = -\frac{15}{16}(x+1)^{-7/2}$, so $M = |f^{(4)}(4)| = \frac{15}{16\cdot 5^{7/2}} \approx 0.00335$. With $h = \frac{4}{n}$,
$$|E_n| \le \frac{4\cdot\frac{256}{n^4}\cdot 0.00335}{180} \approx \frac{0.0191}{n^4}.$$
Require $\frac{0.0191}{n^4} \le 0.01$: $n^4 \ge 1.91$, so $n \ge 1.18$. The Parabolic Rule needs $n$ even, so $n = 2$.

With $n = 2$ and $h = 2$:
$$S_2 \approx \boxed{10.546049}.$$ (The exact value is $\frac{2}{3}(27 - 5\sqrt 5) \approx 10.546483$.)
