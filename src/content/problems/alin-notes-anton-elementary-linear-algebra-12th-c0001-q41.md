---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q41.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13–14, determine whether the homogeneous system has nontrivial solutions by inspection (without pencil and paper).

$$\begin{aligned} 2x_1 - 3x_2 + 4x_3 - x_4 &= 0 \\ 7x_1 + x_2 - 8x_3 + 9x_4 &= 0 \\ 2x_1 + 8x_2 + x_3 - x_4 &= 0 \end{aligned}$$

## Hint

A homogeneous system with more unknowns than equations is guaranteed to have nontrivial solutions.

## Solution

The system has 3 equations and 4 unknowns. A homogeneous system always has the trivial solution, and with more unknowns than equations there must be at least $4 - 3 = 1$ free variable, so there are infinitely many solutions in addition to the trivial one. Hence nontrivial solutions exist.
