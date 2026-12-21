---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q129.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find a formula for the quadratic form that does not use matrices.

4. $[x_1 \quad x_2 \quad x_3]\begin{bmatrix} -2 & \frac{7}{2} & 1 \\ \frac{7}{2} & 0 & 6 \\ 1 & 6 & 3 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$

## Hint

Multiply out the product $\mathbf{x}^TA\mathbf{x} = \sum_{i,j}a_{ij}x_ix_j$ and collect.

## Solution

$$\mathbf{x}^TA\mathbf{x} = -2x_1^2 + 7x_1x_2 + 2x_1x_3 + 12x_2x_3 + 3x_3^2.$$
