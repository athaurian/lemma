---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q126"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q126.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, express the quadratic form in the matrix notation $\mathbf{x}^TA\mathbf{x}$, where $A$ is a symmetric matrix.

1. (a) $3x_1^2 + 7x_2^2$
(b) $4x_1^2 - 9x_2^2 - 6x_1x_2$
(c) $9x_1^2 - x_2^2 + 4x_3^2 + 6x_1x_2 - 8x_1x_3 + x_2x_3$

## Hint

The diagonal entries of $A$ are the coefficients of $x_i^2$, and the off-diagonal entries $a_{ij} = a_{ji}$ are half the coefficient of $x_ix_j$.

## Solution

(a) $A = \begin{bmatrix} 3 & 0 \\ 0 & 7 \end{bmatrix}$.

(b) $A = \begin{bmatrix} 4 & -3 \\ -3 & -9 \end{bmatrix}$.

(c) $A = \begin{bmatrix} 9 & 3 & -4 \\ 3 & -1 & \frac{1}{2} \\ -4 & \frac{1}{2} & 4 \end{bmatrix}$.
