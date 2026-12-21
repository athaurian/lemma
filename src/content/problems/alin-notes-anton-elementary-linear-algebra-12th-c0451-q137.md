---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 137
question_label: "8.2 Exercise 33"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : V \to V$ be the linear operator given by $T_1(\mathbf{v}) = 4\mathbf{v}$. Find a linear operator $T_2 : V \to V$ such that $T_1 \circ T_2 = I$ and $T_2 \circ T_1 = I$.

## Hint

Undo multiplication by $4$.

## Solution

Take $T_2(\mathbf{v}) = \frac14\mathbf{v}$. Then
$$(T_1 \circ T_2)(\mathbf{v}) = 4\cdot\tfrac14\mathbf{v} = \mathbf{v}, \qquad (T_2 \circ T_1)(\mathbf{v}) = \tfrac14\cdot 4\mathbf{v} = \mathbf{v}.$$
