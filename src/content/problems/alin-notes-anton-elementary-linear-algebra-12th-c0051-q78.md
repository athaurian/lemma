---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q78.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 39-40, simplify the expression assuming that $A$, $B$, $C$, and $D$ are invertible.

39. $(AB)^{-1}(AC^{-1})(D^{-1}C^{-1})^{-1}D^{-1}$

## Hint

Use $(XY)^{-1}=Y^{-1}X^{-1}$ and cancel adjacent factors with their inverses.

## Solution

$(AB)^{-1}=B^{-1}A^{-1}$ and $(D^{-1}C^{-1})^{-1}=CD$. Hence
$$B^{-1}A^{-1}AC^{-1}CDD^{-1}=B^{-1}.$$
