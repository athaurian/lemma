---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q139
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q139.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Solve the given inequality (see Section 0.2):

$$x(x-1)(x-2) \le 0$$

## Hint

The three zeros $0$, $1$, $2$ cut the line into four intervals. Track the sign of the product on each.

## Solution

The zeros are $x = 0$, $x = 1$ and $x = 2$. For a product of three factors the sign alternates from interval to interval, and for $x > 2$ all factors are positive:

$$
\begin{array}{c|cccc}
 & x<0 & 0<x<1 & 1<x<2 & x>2 \\
\hline
x & - & + & + & + \\
x-1 & - & - & + & + \\
x-2 & - & - & - & + \\
x(x-1)(x-2) & - & + & - & +
\end{array}
$$

The product is $\le 0$ on $(-\infty,0]$ and $[1,2]$:

$$\boxed{(-\infty,0]\cup[1,2]}$$
