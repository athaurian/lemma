---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 76
question_label: "TF(d)"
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

If $\mathbf{u}$ and $\mathbf{v}$ are vectors in 3-space, then $\|\mathbf{v} \times \mathbf{u}\|$ is equal to the area of the parallelogram determined by $\mathbf{u}$ and $\mathbf{v}$.

## Hint

The area is $\|\mathbf{u}\|\|\mathbf{v}\|\sin\theta$, and $\|\mathbf{v} \times \mathbf{u}\| = \|\mathbf{u} \times \mathbf{v}\|$ because only the direction changes sign.

## Solution

**True.** $\mathbf{v} \times \mathbf{u} = -(\mathbf{u} \times \mathbf{v})$, so the norms are equal, and $\|\mathbf{u} \times \mathbf{v}\|$ is the area of the parallelogram determined by $\mathbf{u}$ and $\mathbf{v}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): True
