---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 123
question_label: "6.2 Exercise 28"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, find a basis for the orthogonal complement of the subspace of $R^n$ spanned by the vectors.

$$v_1 = (1, 4, 5, 6, 9), \quad v_2 = (3, -2, 1, 4, -1),$$
$$v_3 = (-1, 0, -1, -2, -1), \quad v_4 = (2, 3, 5, 7, 8)$$

## Hint

Find the null space of the $4 \times 5$ matrix whose rows are the $v_i$.

## Solution

The matrix has rank 2, so its null space has dimension $5-2 = 3$. A basis for the null space, hence for the orthogonal complement, is

$$\{(-1, -1, 1, 0, 0),\ (-2, -1, 0, 1, 0),\ (-1, -2, 0, 0, 1)\}.$$

Each vector is orthogonal to all four $v_i$, and the three are independent.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q123.py` checks orthogonality to each $v_i$, independence, and the dimension.
