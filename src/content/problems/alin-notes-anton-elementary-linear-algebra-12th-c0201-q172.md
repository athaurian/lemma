---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 172
question_label: "TF(e)"
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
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

The solution set of a consistent linear system $A\mathbf{x} = \mathbf{b}$ of $m$ equations in $n$ unknowns is a subspace of $\mathbb{R}^n$.

## Hint

Check whether $\mathbf{0}$ is a solution.

## Solution

**False.** In general $\mathbf{0}$ is a solution only when $\mathbf{b} = \mathbf{0}$. For $\mathbf{b} \neq \mathbf{0}$ the solution set is not closed under scalar multiplication (see Exercise 22), so it is not a subspace of $\mathbb{R}^n$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): False
