---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 76
question_label: "76"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Solve $1+x+x^{2}+x^{3}+\cdots+x^{99} \leq 0$.

## Hint

Use $1+x+\cdots+x^{99} = \frac{1-x^{100}}{1-x}$ for $x \neq 1$ and treat $x = 1$ separately.

## Solution

For $x \neq 1$, the sum equals $\frac{1-x^{100}}{1-x}$. For $x = 1$ the sum is $100 > 0$, so $x = 1$ is excluded.

If $x < 1$, the denominator is positive, so we need $1-x^{100} \leq 0$, that is $x^{100} \geq 1$. Since $x < 1$, this requires $x \leq -1$.

If $x > 1$, the denominator is negative, so we would need $1-x^{100} \geq 0$, that is $|x| \leq 1$, which is impossible for $x > 1$.

The solution set is $\boxed{(-\infty,-1]}$.
