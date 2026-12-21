---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 173
question_label: "TF(f)"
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
correct_choice: "True"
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

The intersection of any two subspaces of a vector space $V$ is a subspace of $V$.

## Hint

Check the Subspace Test for $U \cap W$.

## Solution

**True.** If $\mathbf{u}, \mathbf{v} \in U \cap W$ and $k$ is a scalar, then $\mathbf{u} + \mathbf{v}$ and $k\mathbf{u}$ lie in $U$ (since $U$ is a subspace) and in $W$ (since $W$ is a subspace), hence in $U \cap W$. Also $\mathbf{0} \in U \cap W$. This is Theorem 4.2.2.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): True
