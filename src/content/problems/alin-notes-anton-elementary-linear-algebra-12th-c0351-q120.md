---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 120
question_label: "6.2 Exercise 25"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 373 / book p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^4$ have the Euclidean inner product, and suppose that $u = (-1, 1, 0, 2)$. Determine whether the vector $u$ is orthogonal to the subspace spanned by the vectors $w_1 = (1, -1, 3, 0)$ and $w_2 = (4, 0, 9, 2)$.

## Hint

A vector is orthogonal to a span exactly when it is orthogonal to every spanning vector.

## Solution

$$u\cdot w_1 = -1-1+0+0 = -2 \neq 0.$$

Since $u$ is not orthogonal to $w_1$, it is not orthogonal to the subspace spanned by $w_1$ and $w_2$. (For completeness $u\cdot w_2 = -4+0+0+4 = 0$.)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q120.py` checks both dot products.
