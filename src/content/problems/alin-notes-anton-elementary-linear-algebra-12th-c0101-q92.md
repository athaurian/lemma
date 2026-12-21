---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 0
question_label: "TF(f)"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

(f) The inverse transformation for a $90^{\circ}$ rotation about the origin in $R^2$ is a $90^{\circ}$ rotation about the origin.

## Hint

The inverse of a rotation through $\theta$ is a rotation through $-\theta$.

## Solution

False. The standard matrix of the $90^{\circ}$ rotation is $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, whose inverse is $\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, a rotation through $-90^{\circ}$ (clockwise $90^{\circ}$), not another $90^{\circ}$ rotation in the same direction.
