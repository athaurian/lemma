---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 6"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q34"
has_diagram: false
---

## Problem

Solve the linear system in Exercise 6 by Gauss-Jordan elimination.

$$\begin{aligned} 2x_1 + 2x_2 + 2x_3 &= 0 \\ -2x_1 + 5x_2 + 2x_3 &= 1 \\ 8x_1 + x_2 + 4x_3 &= -1 \end{aligned}$$

## Hint

After the forward phase, normalize the pivot rows and clear the entries above each leading 1.

## Solution

The augmented matrix is
$$\begin{bmatrix} 2 & 2 & 2 & 0 \\ -2 & 5 & 2 & 1 \\ 8 & 1 & 4 & -1 \end{bmatrix}.$$
One forward elimination (Exercise 6) gives
$$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 7 & 4 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
Multiply row 2 by $\frac{1}{7}$ and add $-1$ times the new row 2 to row 1:
$$\begin{bmatrix} 1 & 0 & \frac{3}{7} & -\frac{1}{7} \\ 0 & 1 & \frac{4}{7} & \frac{1}{7} \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$
With $x_3 = t$ free: $x_1 = -\frac{1}{7} - \frac{3}{7}t = \frac{-1 - 3t}{7}$, $x_2 = \frac{1}{7} - \frac{4}{7}t = \frac{1 - 4t}{7}$.