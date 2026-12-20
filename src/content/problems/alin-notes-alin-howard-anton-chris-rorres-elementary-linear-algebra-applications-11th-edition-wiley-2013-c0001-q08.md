---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex11"
question_number: 8
question_label: "8"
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

(a) $$\begin{aligned} 3x_1 - 2x_2 &= -1 \\ 4x_1 + 5x_2 &= 3 \\ 7x_1 + 3x_2 &= 2 \end{aligned}$$

(b) $$\begin{aligned} 2x_1 + 2x_3 &= 1 \\ 3x_1 - x_2 + 4x_3 &= 7 \\ 6x_1 + x_2 - x_3 &= 0 \end{aligned}$$

(c) $$\begin{aligned} x_1 &= 1 \\ x_2 &= 2 \\ x_3 &= 3 \end{aligned}$$

## Hint

Pad each row with zeros for unknowns that do not occur, and put the constants after the last coefficient column.

## Solution

(a) $$\begin{bmatrix} 3 & -2 & -1 \\ 4 & 5 & 3 \\ 7 & 3 & 2 \end{bmatrix}$$

(b) Unknowns $x_1, x_2, x_3$; note the missing $x_2$ in the first row and the missing $x_3$ coefficient $-1$ in the third row:
$$\begin{bmatrix} 2 & 0 & 2 & 1 \\ 3 & -1 & 4 & 7 \\ 6 & 1 & -1 & 0 \end{bmatrix}$$

(c) $$\begin{bmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 3 \end{bmatrix}$$