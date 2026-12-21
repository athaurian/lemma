---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 171
question_label: "TF(d)"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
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

The kernel of a matrix transformation $T_A: \mathbb{R}^n \to \mathbb{R}^m$ is a subspace of $\mathbb{R}^m$.

## Hint

The kernel consists of the vectors $\mathbf{x}$ in the domain with $T_A(\mathbf{x}) = \mathbf{0}$.

## Solution

**False.** The kernel is a subspace of the domain $\mathbb{R}^n$, not of the codomain $\mathbb{R}^m$: it consists of the vectors $\mathbf{x} \in \mathbb{R}^n$ with $A\mathbf{x} = \mathbf{0}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): False
