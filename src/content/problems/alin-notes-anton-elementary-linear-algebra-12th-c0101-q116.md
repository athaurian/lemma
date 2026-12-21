---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.10 (Applications of Linear Systems)"
paper_slug: "alin-anton-12e-es110"
question_number: 0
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 123)"
rubric_files: []
has_diagram: false
---

## Problem

(e) Given any $n$ points in the $xy$-plane, there is a unique polynomial of degree $n - 1$ or less whose graph passes through those points.

## Hint

Consider what happens when two of the points have the same $x$-coordinate.

## Solution

False. The interpolation polynomial of degree $n-1$ or less is unique only when the $n$ points have distinct $x$-coordinates. For example, the points $(0,0)$ and $(0,1)$ have no graph $y = p(x)$ passing through both, since a function takes one value at $x = 0$.
