---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q55"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 0
question_label: "TF(e)"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 104)"
rubric_files: []
has_diagram: false
---

## Problem

(e) If $T_A : R^n \to R^n$ and if $T_A(\mathbf{x}) = \mathbf{0}$ for every vector $\mathbf{x}$ in $R^n$, then $A$ is the $n \times n$ zero matrix.

## Hint

Look at the images of the standard basis vectors.

## Solution

True. The $j$th column of $A$ is $T_A(\mathbf{e}_j) = \mathbf{0}$ for every $j$, so every column of $A$ is the zero vector and $A$ is the $n \times n$ zero matrix.
