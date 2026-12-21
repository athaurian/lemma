---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 78
question_label: "TF(f)"
language: "en"
topics:
  - "vectors-in-plane-and-space"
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

TF. Determine whether the statement is true or false, and justify your answer.

If $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ are vectors in $\mathbb{R}^3$, where $\mathbf{u}$ is nonzero and $\mathbf{u} \times \mathbf{v} = \mathbf{u} \times \mathbf{w}$, then $\mathbf{v} = \mathbf{w}$.

## Hint

Rewrite $\mathbf{u} \times \mathbf{v} = \mathbf{u} \times \mathbf{w}$ as $\mathbf{u} \times (\mathbf{v} - \mathbf{w}) = \mathbf{0}$ and recall when a cross product vanishes.

## Solution

**False.** From $\mathbf{u} \times (\mathbf{v} - \mathbf{w}) = \mathbf{0}$ we can only conclude that $\mathbf{v} - \mathbf{w}$ is parallel to $\mathbf{u}$, not that it is zero. For example, $\mathbf{u} = \mathbf{i}$, $\mathbf{v} = \mathbf{j}$, $\mathbf{w} = \mathbf{j} + \mathbf{i}$: then $\mathbf{u} \times \mathbf{v} = \mathbf{i} \times \mathbf{j} = \mathbf{k}$ and $\mathbf{u} \times \mathbf{w} = \mathbf{i} \times (\mathbf{j} + \mathbf{i}) = \mathbf{k}$, but $\mathbf{v} \neq \mathbf{w}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): False
