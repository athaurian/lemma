---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 170
question_label: "TF(c)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 234)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 582, Answers to Exercises)"
has_diagram: false
---

## Problem

TF. Determine whether the statement is true or false, and justify your answer.

Every subset of a vector space $V$ that contains the zero vector in $V$ is a subspace of $V$.

## Hint

Containing $\mathbf{0}$ is only one of the three conditions of the Subspace Test.

## Solution

**False.** For example, the set $\{(0, 0)\} \cup \{(1, 1)\}$ in $\mathbb{R}^2$ contains the zero vector but $(1, 1) + (1, 1) = (2, 2)$ is not in the set, so it is not closed under addition.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): False
