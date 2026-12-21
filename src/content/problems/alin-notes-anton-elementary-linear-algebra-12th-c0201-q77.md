---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 77
question_label: "TF(e)"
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

For all vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in 3-space, the vectors $(\mathbf{u} \times \mathbf{v}) \times \mathbf{w}$ and $\mathbf{u} \times (\mathbf{v} \times \mathbf{w})$ are the same.

## Hint

The cross product is not associative. Try $\mathbf{u} = \mathbf{i}$, $\mathbf{v} = \mathbf{i}$, $\mathbf{w} = \mathbf{j}$.

## Solution

**False.** The cross product is not associative. For example, with $\mathbf{u} = \mathbf{i}$, $\mathbf{v} = \mathbf{i}$, $\mathbf{w} = \mathbf{j}$:
$$(\mathbf{i} \times \mathbf{i}) \times \mathbf{j} = \mathbf{0} \times \mathbf{j} = \mathbf{0}, \qquad \mathbf{i} \times (\mathbf{i} \times \mathbf{j}) = \mathbf{i} \times \mathbf{k} = -\mathbf{j}.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A23): False
