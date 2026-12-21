---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 29
question_label: "TF(e)"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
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
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

TF. Determine whether the statement is true or false, and justify your answer.

If $\mathbf{x}_1$ and $\mathbf{x}_2$ are two solutions of the nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$, then $\mathbf{x}_1 - \mathbf{x}_2$ is a solution of the corresponding homogeneous linear system.

## Hint

Compute $A(\mathbf{x}_1 - \mathbf{x}_2)$ using linearity.

## Solution

**True.** By linearity, $A(\mathbf{x}_1 - \mathbf{x}_2) = A\mathbf{x}_1 - A\mathbf{x}_2 = \mathbf{b} - \mathbf{b} = \mathbf{0}$, so $\mathbf{x}_1 - \mathbf{x}_2$ solves $A\mathbf{x} = \mathbf{0}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): True
