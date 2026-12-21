---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es31"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 171 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

22. Show that there do not exist scalars $c_1$, $c_2$, and $c_3$ such that

$$c_1(1, 0, 1, 0) + c_2(1, 0, -2, 1) + c_3(2, 0, 1, 2) = (1, -2, 2, 3).$$

## Hint

Look at the second component of each vector.

## Solution

Every vector on the left side has second component $0$, so the second component of any linear combination is $0 \cdot c_1 + 0 \cdot c_2 + 0 \cdot c_3 = 0$. The right side has second component $-2 \neq 0$. Hence no choice of $c_1, c_2, c_3$ can satisfy the equation.
