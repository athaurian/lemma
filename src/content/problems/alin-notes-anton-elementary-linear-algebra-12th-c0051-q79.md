---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q79.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 39-40, simplify the expression assuming that $A$, $B$, $C$, and $D$ are invertible.

40. $(AC^{-1})^{-1}(AC^{-1})(AC^{-1})^{-1}AD^{-1}$

## Hint

A matrix times its inverse cancels, leaving only the outer factors.

## Solution

Since $(AC^{-1})^{-1}(AC^{-1})=I$,
$$(AC^{-1})^{-1}AD^{-1}=CA^{-1}AD^{-1}=CD^{-1}.$$
