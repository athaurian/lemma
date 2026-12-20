---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 23 / book p. 9)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, find the augmented matrix for the linear system.

(a) $$\begin{aligned} -2x_1 &= 6 \\ 3x_1 &= 8 \\ 9x_1 &= -3 \end{aligned}$$

(b) $$\begin{aligned} 6x_1 - x_2 + 3x_3 &= 4 \\ 5x_2 - x_3 &= 1 \end{aligned}$$

(c) $$\begin{aligned} 2x_2 - 3x_4 + x_5 &= 0 \\ -3x_1 - x_2 + x_3 &= -1 \\ 6x_1 + 2x_2 - x_3 + 2x_4 - 3x_5 &= 6 \end{aligned}$$

## Hint

List the unknowns in a fixed order, put each equation's coefficients in that order in one row (writing 0 for a missing unknown), and place the constant terms in the last column.

## Solution

(a) Only $x_1$ appears, so the coefficient matrix has one column:
$$\begin{bmatrix} -2 & 6 \\ 3 & 8 \\ 9 & -3 \end{bmatrix}$$

(b) Unknowns $x_1, x_2, x_3$:
$$\begin{bmatrix} 6 & -1 & 3 & 4 \\ 0 & 5 & -1 & 1 \end{bmatrix}$$

(c) Unknowns $x_1, x_2, x_3, x_4, x_5$:
$$\begin{bmatrix} 0 & 2 & 0 & -3 & 1 & 0 \\ -3 & -1 & 1 & 0 & 0 & -1 \\ 6 & 2 & -1 & 2 & -3 & 6 \end{bmatrix}$$