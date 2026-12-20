---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q140
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Review and Preview Problems (Chapter 2)
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-rp2
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q140.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 159 / book p. 150)
has_diagram: false
---

## Problem

Solve the given inequality (see Section 0.2):

$$x^3 + 3x^2 + 2x \ge 0$$

## Hint

Factor out $x$ and then factor the quadratic.

## Solution

Factor:

$$x^3 + 3x^2 + 2x = x(x^2 + 3x + 2) = x(x+1)(x+2).$$

The zeros are $x = -2$, $x = -1$ and $x = 0$. Sign chart:

$$
\begin{array}{c|cccc}
 & x<-2 & -2<x<-1 & -1<x<0 & x>0 \\
\hline
x+2 & - & + & + & + \\
x+1 & - & - & + & + \\
x & - & - & - & + \\
x(x+1)(x+2) & - & + & - & +
\end{array}
$$

The product is nonnegative on $[-2,-1]$ and on $[0,\infty)$:

$$\boxed{[-2,-1]\cup[0,\infty)}$$
