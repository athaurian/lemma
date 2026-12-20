---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---

## Problem

Let

$$\begin{bmatrix} a & 0 & b & 2 \\ a & a & 4 & 4 \\ 0 & a & 2 & b \end{bmatrix}$$

be the augmented matrix for a linear system. Find for what values of $a$ and $b$ the system has

(a) a unique solution.

(b) a one-parameter solution.

(c) a two-parameter solution.

(d) no solution.

## Hint

Subtract the first row from the second, then eliminate to reach a triangular form whose last pivot involves $b - 2$. Split the cases $b \ne 2$ and $b = 2$.

## Solution

Subtract the first row from the second row, and then subtract the new second row from the third row:

$$\begin{bmatrix} a & 0 & b & 2 \\ 0 & a & 4 - b & 2 \\ 0 & 0 & b - 2 & b - 2 \end{bmatrix}$$

The third row reads $(b - 2)x_3 = b - 2$.

Case $b \ne 2$: then $x_3 = 1$. If $a \ne 0$, the second row gives $x_2 = (b - 2)/a$ and the first row gives $x_1 = (2 - b)/a$, a unique solution. If $a = 0$, the first row reads $b = 2$, a contradiction, so there is no solution.

Case $b = 2$: the third row vanishes and the system becomes

$$ax_1 + 2x_3 = 2, \qquad ax_2 + 2x_3 = 2.$$

If $a \ne 0$, then $x_3$ is free and $x_1 = x_2 = (2 - 2x_3)/a$, a one-parameter solution. If $a = 0$, then $2x_3 = 2$ forces $x_3 = 1$ while $x_1$ and $x_2$ are free, a two-parameter solution.

Summarizing:

(a) $a \ne 0$ and $b \ne 2$.
(b) $a \ne 0$ and $b = 2$.
(c) $a = 0$ and $b = 2$.
(d) $a = 0$ and $b \ne 2$.

## Rubric Notes

Official answer key: (a) $a \ne 0$ and $b \ne 2$ (b) $a \ne 0$ and $b = 2$ (c) $a = 0$ and $b = 2$ (d) $a = 0$ and $b \ne 2$
