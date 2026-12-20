---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q024"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 24
question_label: "9.8 Exercise 24"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q024.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-24, find the Taylor series in $x - a$ through the term $(x - a)^3$.

24. $2 - x + 3x^2 - x^3, a = -1$

## Hint

Compute the polynomial and its first three derivatives at $x = -1$.

## Solution

For $f(x) = 2 - x + 3x^2 - x^3$,

$$f'(x) = -1 + 6x - 3x^2, \qquad f''(x) = 6 - 6x, \qquad f'''(x) = -6.$$

At $a = -1$,

$$f(-1) = 7, \qquad f'(-1) = -10, \qquad f''(-1) = 12, \qquad f'''(-1) = -6.$$

Therefore

$$
\begin{aligned}
f(x) &= 7 - 10(x + 1) + \frac{12}{2}(x + 1)^2 - \frac{6}{6}(x + 1)^3 \\
&= 7 - 10(x + 1) + 6(x + 1)^2 - (x + 1)^3
\end{aligned}
$$

Since $f'''$ is constant, the expansion stops after the cubic term and the equality is exact.
