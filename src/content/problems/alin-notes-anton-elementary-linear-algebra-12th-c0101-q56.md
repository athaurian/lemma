---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q56"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 0
question_label: "TF(f)"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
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

(f) There is only one matrix transformation $T : R^n \to R^m$ such that $T(-\mathbf{x}) = -T(\mathbf{x})$ for every vector $\mathbf{x}$ in $R^n$.

## Hint

Every matrix transformation has this oddness property.

## Solution

False. For every $m \times n$ matrix $A$, $T_A(-\mathbf{x}) = A(-\mathbf{x}) = -A\mathbf{x} = -T_A(\mathbf{x})$. So every one of the infinitely many matrix transformations from $R^n$ to $R^m$ satisfies the condition, not just one.
