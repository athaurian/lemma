---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 122
question_label: "6.2 Exercise 27"
points: null
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q122.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, find a basis for the orthogonal complement of the subspace of $R^n$ spanned by the vectors.

$$v_1 = (1, 4, 5, 2), \quad v_2 = (2, 1, 3, 0), \quad v_3 = (-1, 3, 2, 2)$$

## Hint

The orthogonal complement is the null space of the matrix with rows $v_1$, $v_2$, $v_3$.

## Solution

The matrix whose rows are $v_1$, $v_2$, $v_3$ has rank 2, so the orthogonal complement has dimension $4-2 = 2$. Reducing gives the two null space basis vectors

$$\{(-1,-1,1,0),\ (2,-4,0,7)\}.$$

Each is orthogonal to all three $v_i$: for example $(2,-4,0,7)\cdot v_1 = 2-16+0+14 = 0$, and similarly for the others.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q122.py` checks orthogonality to each $v_i$ and the dimension.
