---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 0
question_label: "TF(d)"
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

(d) There are linear transformations from $R^n$ to $R^m$ that are not matrix transformations.

## Hint

Recall the theorem that every linear transformation from $R^n$ to $R^m$ is multiplication by its standard matrix.

## Solution

False. Every linear transformation $T : R^n \to R^m$ is a matrix transformation: $T(\mathbf{x}) = A\mathbf{x}$ where $A$ is the $m \times n$ matrix with columns $T(\mathbf{e}_1), \dots, T(\mathbf{e}_n)$.
