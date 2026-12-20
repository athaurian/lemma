---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q498"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.7 - Operations on Power Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 33
question_label: "9.7 Exercise 33"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q498.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 497)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\{f_n\}$ be the Fibonacci sequence defined by
$$f_0 = 0, \qquad f_1 = 1, \qquad f_{n+2} = f_{n+1} + f_n.$$
(See Problem 52 of Section 9.1 and Problem 36 of Section 9.6.) If $F(x) = \sum_{n=0}^{\infty} f_n x^n$, show that
$$F(x) - xF(x) - x^2F(x) = x$$
and then use this fact to obtain a simple formula for $F(x)$.

## Hint

Shift the index in $xF$ and $x^2F$ and use the Fibonacci recurrence.

## Solution

Compute
$$F(x) - xF(x) - x^2F(x) = \sum_{n=0}^{\infty} f_n x^n - \sum_{n=0}^{\infty} f_n x^{n+1} - \sum_{n=0}^{\infty} f_n x^{n+2}.$$
The coefficient of $x^k$ for $k \ge 2$ is $f_k - f_{k-1} - f_{k-2} = 0$ by the recurrence. The constant term is $f_0 = 0$ and the $x$ term is $f_1 - f_0 = 1$, so the whole expression equals $x$.

Therefore
$$F(x)(1 - x - x^2) = x \implies \boxed{F(x) = \frac{x}{1 - x - x^2}},$$
valid for $|x| < \frac{\sqrt5 - 1}{2}$, the radius found in Problem 36.
