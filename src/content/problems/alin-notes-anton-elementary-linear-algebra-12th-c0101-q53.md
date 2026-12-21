---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 0
question_label: "TF(c)"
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

(c) There is at least one linear transformation $T : R^n \to R^m$ for which $T(2\mathbf{x}) = 4T(\mathbf{x})$ for some vector $\mathbf{x}$ in $R^n$.

## Hint

Try $\mathbf{x} = \mathbf{0}$.

## Solution

True. Every linear transformation satisfies $T(\mathbf{0}) = \mathbf{0}$, so for $\mathbf{x} = \mathbf{0}$,
$$T(2\mathbf{0}) = T(\mathbf{0}) = \mathbf{0} = 4T(\mathbf{0}).$$
(More generally the equality $T(2\mathbf{x}) = 2T(\mathbf{x}) = 4T(\mathbf{x})$ holds exactly when $T(\mathbf{x}) = \mathbf{0}$.)
