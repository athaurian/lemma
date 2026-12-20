---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q32.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the augmented matrix for a linear system has been reduced by row operations to the given row echelon form. Solve the system.

(a) $\begin{bmatrix} 1 & 0 & 0 & -3 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 7 \end{bmatrix}$

(b) $\begin{bmatrix} 1 & 0 & 0 & -7 & 8 \\ 0 & 1 & 0 & 3 & 2 \\ 0 & 0 & 1 & 1 & -5 \end{bmatrix}$

(c) $\begin{bmatrix} 1 & -6 & 0 & 0 & 3 & -2 \\ 0 & 0 & 1 & 0 & 4 & 7 \\ 0 & 0 & 0 & 1 & 5 & 8 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

(d) $\begin{bmatrix} 1 & -3 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Identify the pivot columns first: each pivot gives a leading variable, and every other column gives a free variable.

## Solution

(a) $x_1 = -3$, $x_2 = 0$, $x_3 = 7$.

(b) Leading variables $x_1, x_2, x_3$ with $x_4 = t$ free: $x_1 = 8 + 7t$, $x_2 = 2 - 3t$, $x_3 = -5 - t$.

(c) Leading variables $x_1, x_3, x_4$ with $x_2 = s$ and $x_5 = t$ free: $x_4 = 8 - 5t$, $x_3 = 7 - 4t$, $x_1 = -2 + 6s - 3t$.

(d) Leading variables $x_1, x_3, x_4$ with $x_2 = t$ free: $x_1 = 3t$, $x_3 = 0$, $x_4 = 0$.