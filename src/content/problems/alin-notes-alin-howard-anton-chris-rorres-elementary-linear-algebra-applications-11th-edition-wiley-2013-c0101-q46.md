---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 3
question_label: "3"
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

$$\begin{bmatrix} 2 & -4 & 1 & 6 \\ -4 & 0 & 3 & -1 \\ 0 & 1 & -1 & 3 \end{bmatrix}$$

## Hint

The matrix has three unknowns, so the system is square. Eliminate column by column and back-substitute from the last pivot.

## Solution

The system is

$$\begin{aligned} 2x_1 - 4x_2 + x_3 &= 6 \\ -4x_1 + 3x_3 &= -1 \\ x_2 - x_3 &= 3 \end{aligned}$$

Divide the first row by $2$ and add $4$ times it to the second row:

$$\begin{bmatrix} 1 & -2 & \frac{1}{2} & 3 \\ 0 & -8 & 5 & 11 \\ 0 & 1 & -1 & 3 \end{bmatrix}$$

Swap the second and third rows:

$$\begin{bmatrix} 1 & -2 & \frac{1}{2} & 3 \\ 0 & 1 & -1 & 3 \\ 0 & -8 & 5 & 11 \end{bmatrix}$$

Add $8$ times the second row to the third row:

$$\begin{bmatrix} 1 & -2 & \frac{1}{2} & 3 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & -3 & 35 \end{bmatrix}$$

The last row gives $x_3 = -\frac{35}{3}$. Then $x_2 = 3 + x_3 = -\frac{26}{3}$ and $x_1 = 3 + 2x_2 - \frac{1}{2}x_3 = -\frac{17}{2}$.

## Rubric Notes

Official answer key: $2x_1 - 4x_2 + x_3 = 6$, $-4x_1 + 3x_3 = -1$, $x_2 - x_3 = 3$, $x_1 = -17/2$, $x_2 = -26/3$, $x_3 = -35/3$.
