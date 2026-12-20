---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the linear system by Gaussian elimination.

$$\begin{aligned} 2x_1 + 2x_2 + 2x_3 &= 0 \\ -2x_1 + 5x_2 + 2x_3 &= 1 \\ 8x_1 + x_2 + 4x_3 &= -1 \end{aligned}$$

## Hint

Divide the first row by 2 to get a leading 1, eliminate below it, and watch whether the last two rows become multiples of each other.

## Solution

The augmented matrix is
$$\begin{bmatrix} 2 & 2 & 2 & 0 \\ -2 & 5 & 2 & 1 \\ 8 & 1 & 4 & -1 \end{bmatrix}.$$
Multiply row 1 by $\frac{1}{2}$, add 2 times it to row 2, and add $-8$ times it to row 3:
$$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 7 & 4 & 1 \\ 0 & -7 & -4 & -1 \end{bmatrix}.$$
Adding row 2 to row 3 gives a zero row, so there are infinitely many solutions. With $x_3 = t$: $x_2 = \frac{1 - 4t}{7}$ and $x_1 = -x_2 - x_3 = \frac{-1 - 3t}{7}$.