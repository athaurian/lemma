---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 0
question_label: "TF(g)"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 104)"
rubric_files: []
has_diagram: false
---

## Problem

(g) If $\mathbf{b}$ is a nonzero vector in $R^n$, then $T(\mathbf{x}) = \mathbf{x} + \mathbf{b}$ is a matrix operator on $R^n$.

## Hint

Evaluate at $\mathbf{0}$.

## Solution

False. $T(\mathbf{0}) = \mathbf{b} \neq \mathbf{0}$, so $T$ is not linear and hence is not a matrix operator.
