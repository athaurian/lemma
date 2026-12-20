---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 5
question_label: "5"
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

Find a linear system in the unknowns $x_1$, $x_2$, $x_3$, ... that corresponds to the given augmented matrix.

(a) $\begin{bmatrix} 2 & 0 & 0 \\ 3 & -4 & 0 \\ 0 & 1 & 1 \end{bmatrix}$

(b) $\begin{bmatrix} 3 & 0 & -2 & 5 \\ 7 & 1 & 4 & -3 \\ 0 & -2 & 1 & 7 \end{bmatrix}$

## Hint

Each row gives one equation: the entries before the last column multiply $x_1, x_2, \dots$ in order, and the last entry is the constant on the right.

## Solution

(a) The matrix has three columns, so the unknowns are $x_1$ and $x_2$ and the last column is the constant:
$$\begin{aligned} 2x_1 &= 0 \\ 3x_1 - 4x_2 &= 0 \\ x_2 &= 1 \end{aligned}$$

(b) Four columns: unknowns $x_1, x_2, x_3$:
$$\begin{aligned} 3x_1 - 2x_3 &= 5 \\ 7x_1 + x_2 + 4x_3 &= -3 \\ -2x_2 + x_3 &= 7 \end{aligned}$$