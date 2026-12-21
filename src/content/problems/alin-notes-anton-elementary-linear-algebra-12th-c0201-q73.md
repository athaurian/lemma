---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 73
question_label: "TF(a)"
language: "en"
topics:
  - "vectors-in-plane-and-space"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

TF. Determine whether the statement is true or false, and justify your answer.

The cross product of two nonzero vectors $\mathbf{u}$ and $\mathbf{v}$ is a nonzero vector if and only if $\mathbf{u}$ and $\mathbf{v}$ are not parallel.

## Hint

Use $\|\mathbf{u} \times \mathbf{v}\| = \|\mathbf{u}\|\|\mathbf{v}\|\sin\theta$.

## Solution

**True.** If $\mathbf{u}$ and $\mathbf{v}$ are nonzero and not parallel, then $0 < \theta < \pi$, so $\sin\theta > 0$ and $\|\mathbf{u} \times \mathbf{v}\| > 0$. If they are parallel, $\theta = 0$ or $\pi$, so $\sin\theta = 0$ and $\mathbf{u} \times \mathbf{v} = \mathbf{0}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): True
