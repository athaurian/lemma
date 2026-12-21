---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 7 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-supp7"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q58.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 459 / book p. 445)"
rubric_files: []
has_diagram: false
---

## Problem

6. Express each quadratic form in the matrix notation $\mathbf{x}^T A \mathbf{x}$.
(a) $-4x_1^2 + 16x_2^2 - 15x_1x_2$
(b) $9x_1^2 - x_2^2 + 4x_3^2 + 6x_1x_2 - 8x_1x_3 + x_2x_3$

## Hint

In $\mathbf{x}^T A\mathbf{x}$ the diagonal entry $a_{ii}$ is the coefficient of $x_i^2$ and the off-diagonal entries $a_{ij} = a_{ji}$ are half the coefficient of $x_ix_j$.

## Solution

(a) The coefficient of $x_1^2$ is $-4$, of $x_2^2$ is $16$, and of $x_1x_2$ is $-15$, so
$$\mathbf{x}^T A\mathbf{x} = \begin{bmatrix} x_1 & x_2 \end{bmatrix} \begin{bmatrix} -4 & -15/2 \\ -15/2 & 16 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}.$$

(b) The diagonal entries are $9$, $-1$, $4$ and the off-diagonal entries are $6/2 = 3$ for $x_1x_2$, $-8/2 = -4$ for $x_1x_3$, and $1/2$ for $x_2x_3$:
$$\mathbf{x}^T A\mathbf{x} = \begin{bmatrix} x_1 & x_2 & x_3 \end{bmatrix} \begin{bmatrix} 9 & 3 & -4 \\ 3 & -1 & 1/2 \\ -4 & 1/2 & 4 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}.$$
