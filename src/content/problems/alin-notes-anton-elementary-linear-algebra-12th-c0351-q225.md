---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q225"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 225
question_label: "6.4 Exercise 17"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q225.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the orthogonal projection of $u$ on the subspace of $R^3$ spanned by the vectors $v_1$ and $v_2$.

$$u = (1, -6, 1); \quad v_1 = (-1, 2, 1), \quad v_2 = (2, 2, 4)$$

## Hint

Orthogonalize the spanning vectors, then project $u$ onto each.

## Solution

Gram–Schmidt: $w_1 = (-1,2,1)$ and

$$w_2 = (2,2,4)-\tfrac{6}{6}(-1,2,1) = (3,0,3).$$

Projecting:

$$\operatorname{proj} u = \tfrac{u\cdot w_1}{\|w_1\|^2}w_1+\tfrac{u\cdot w_2}{\|w_2\|^2}w_2 = \tfrac{-12}{6}(-1,2,1)+\tfrac{6}{18}(3,0,3) = (2,-4,-2)+(1,0,1) = (3,-4,-1).$$

Check: $u-(3,-4,-1) = (-2,-2,2)$ is orthogonal to $v_1$ and $v_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q225.py` checks the projection and orthogonality.
