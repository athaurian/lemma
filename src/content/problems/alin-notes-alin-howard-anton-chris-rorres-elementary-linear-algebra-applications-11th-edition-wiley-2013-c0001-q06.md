---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 6
question_label: "6"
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

(a) $\begin{bmatrix} 0 & 3 & -1 & -1 & -1 \\ 5 & 2 & 0 & -3 & -6 \end{bmatrix}$

(b) $\begin{bmatrix} 3 & 0 & 1 & -4 & 3 \\ -4 & 0 & 4 & 1 & -3 \\ -1 & 3 & 0 & -2 & -9 \\ 0 & 0 & 0 & 1 & -2 \end{bmatrix}$

## Hint

Count the columns: with $n+1$ columns there are $n$ unknowns, and each row is one equation with the last entry as its constant term.

## Solution

(a) Five columns: unknowns $x_1, x_2, x_3, x_4$:
$$\begin{aligned} 3x_2 - x_3 - x_4 &= -1 \\ 5x_1 + 2x_2 - 3x_4 &= -6 \end{aligned}$$

(b) Five columns: unknowns $x_1, x_2, x_3, x_4$:
$$\begin{aligned} 3x_1 + x_3 - 4x_4 &= 3 \\ -4x_1 + 4x_3 + x_4 &= -3 \\ -x_1 + 3x_2 - 2x_4 &= -9 \\ x_4 &= -2 \end{aligned}$$