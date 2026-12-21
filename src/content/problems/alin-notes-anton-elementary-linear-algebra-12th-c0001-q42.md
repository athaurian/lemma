---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q42.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13–14, determine whether the homogeneous system has nontrivial solutions by inspection (without pencil and paper).

$$\begin{aligned} x_1 + 3x_2 - x_3 &= 0 \\ x_2 - 8x_3 &= 0 \\ 4x_3 &= 0 \end{aligned}$$

## Hint

The system is already triangular, so read it from the bottom equation upward.

## Solution

The last equation gives $x_3 = 0$. Substituting into the second gives $x_2 = 0$, and then the first gives $x_1 = 0$. The only solution is the trivial one, so there are no nontrivial solutions.
