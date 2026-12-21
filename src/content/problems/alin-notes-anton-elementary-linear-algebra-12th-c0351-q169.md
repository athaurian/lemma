---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 169
question_label: "6.3 Exercise 19"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 19–22, let $R^3$ have the Euclidean inner product.

a. Find the orthogonal projection of $u$ onto the plane spanned by the vectors $v_1$ and $v_2$.

b. Find the component of $u$ orthogonal to the plane spanned by the vectors $v_1$ and $v_2$, and confirm that this component is orthogonal to the plane.

$$u = (4, 2, 1), \quad v_1 = \left(\tfrac13, \tfrac23, -\tfrac23\right), \quad v_2 = \left(\tfrac23, \tfrac13, \tfrac23\right)$$

## Hint

The vectors $v_1$ and $v_2$ are orthonormal, so $\operatorname{proj}_W u = \langle u,v_1\rangle v_1+\langle u,v_2\rangle v_2$.

## Solution

$\langle u,v_1\rangle = \tfrac43+\tfrac43-\tfrac23 = 2$ and $\langle u,v_2\rangle = \tfrac83+\tfrac23+\tfrac23 = 4$.

a. $\operatorname{proj}_W u = 2v_1+4v_2 = \left(\tfrac23+\tfrac83, \tfrac43+\tfrac43, -\tfrac43+\tfrac83\right) = \left(\tfrac{10}{3},\tfrac83,\tfrac43\right)$.

b. $u-\operatorname{proj}_W u = \left(\tfrac23,-\tfrac23,-\tfrac13\right)$, which is orthogonal to both $v_1$ and $v_2$ (for example $\tfrac23-\tfrac43+\tfrac23 = 0$), hence to the plane.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q169.py` checks the projection and orthogonality.
