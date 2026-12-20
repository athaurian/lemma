---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 115)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---

## Problem

In Exercises 1-4 the given matrix represents an augmented matrix for a linear system. Write the corresponding set of linear equations for the system, and use Gaussian elimination to solve the linear system. Introduce free parameters as necessary.

$$\begin{bmatrix} 3 & -1 & 0 & 4 & 1 \\ 2 & 0 & 3 & 3 & -1 \end{bmatrix}$$

## Hint

Write one equation per row, taking the last column as the right-hand side, then eliminate to reduced row echelon form. With two equations and four unknowns, expect free parameters.

## Solution

The augmented matrix represents the system

$$\begin{aligned} 3x_1 - x_2 + 4x_4 &= 1 \\ 2x_1 + 3x_3 + 3x_4 &= -1 \end{aligned}$$

Swap the two rows and divide the new first row by $2$:

$$\begin{bmatrix} 2 & 0 & 3 & 3 & -1 \\ 3 & -1 & 0 & 4 & 1 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 & \frac{3}{2} & \frac{3}{2} & -\frac{1}{2} \\ 3 & -1 & 0 & 4 & 1 \end{bmatrix}$$

Subtract $3$ times the first row from the second, then multiply the second row by $-1$:

$$\begin{bmatrix} 1 & 0 & \frac{3}{2} & \frac{3}{2} & -\frac{1}{2} \\ 0 & 1 & \frac{9}{2} & \frac{1}{2} & -\frac{5}{2} \end{bmatrix}$$

This is the reduced row echelon form, so

$$x_1 = -\frac{1}{2} - \frac{3}{2}x_3 - \frac{3}{2}x_4, \qquad x_2 = -\frac{5}{2} - \frac{9}{2}x_3 - \frac{1}{2}x_4.$$

Writing the free parameters as $x_3 = s$ and $x_4 = t$,

$$x_1 = -\frac{3}{2}s - \frac{3}{2}t - \frac{1}{2}, \quad x_2 = -\frac{9}{2}s - \frac{1}{2}t - \frac{5}{2}, \quad x_3 = s, \quad x_4 = t.$$

## Rubric Notes

Official answer key: $3x_1 - x_2 + 4x_4 = 1$, $2x_1 + 3x_3 + 3x_4 = -1$, $x_1 = -\frac{3}{2}s - \frac{3}{2}t - \frac{1}{2}$, $x_2 = -\frac{9}{2}s - \frac{1}{2}t - \frac{5}{2}$, $x_3 = s$, $x_4 = t$.
