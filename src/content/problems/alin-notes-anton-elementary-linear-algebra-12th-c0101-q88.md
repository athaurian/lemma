---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 0
question_label: "TF(b)"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 112)"
rubric_files: []
has_diagram: false
---

## Problem

(b) If $T_A$ and $T_B$ are matrix operators on $R^n$ and $\mathbf{x}$ is a vector in $R^n$, then $T_B \circ T_A(\mathbf{x}) = BA\mathbf{x}$.

## Hint

Apply the definition of composition from the inside out.

## Solution

True. By definition,
$$(T_B \circ T_A)(\mathbf{x}) = T_B(T_A(\mathbf{x})) = T_B(A\mathbf{x}) = B(A\mathbf{x}) = (BA)\mathbf{x}.$$
