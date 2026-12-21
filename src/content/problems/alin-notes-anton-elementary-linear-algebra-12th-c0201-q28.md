---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 28
question_label: "TF(d)"
language: "en"
topics:
  - "linear-systems"
  - "vectors-in-plane-and-space"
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

All solution vectors of the linear system $A\mathbf{x} = \mathbf{b}$ are orthogonal to the row vectors of the matrix $A$ if and only if $\mathbf{b} = \mathbf{0}$.

## Hint

A solution $\mathbf{x}$ satisfies $A\mathbf{x} = \mathbf{b}$, and the entries of $A\mathbf{x}$ are exactly the dot products of the rows of $A$ with $\mathbf{x}$.

## Solution

**True.** If $\mathbf{b} = \mathbf{0}$, then each row dotted with any solution is a component of $A\mathbf{x} = \mathbf{0}$, hence zero. Conversely, if every solution is orthogonal to every row, then every component of $A\mathbf{x}$ is zero, so $A\mathbf{x} = \mathbf{0}$ for every solution, which forces $\mathbf{b} = \mathbf{0}$ (provided the system is consistent, which is assumed when speaking of its solutions).

## Rubric Notes

Official answer (Answers to Exercises, p. A23): True
