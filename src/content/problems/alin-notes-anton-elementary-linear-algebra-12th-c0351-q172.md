---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 172
question_label: "6.3 Exercise 22"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q172.py"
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

$$u = (1, 0, 2), \quad v_1 = (3, 1, 2), \quad v_2 = (-1, 1, 1)$$

## Hint

The vectors are orthogonal, so project on each separately using $\frac{\langle u,v_i\rangle}{\|v_i\|^2}v_i$.

## Solution

$\langle u,v_1\rangle = 7$, $\|v_1\|^2 = 14$, $\langle u,v_2\rangle = 1$, $\|v_2\|^2 = 3$.

a. $\operatorname{proj}_W u = \tfrac12(3,1,2)+\tfrac13(-1,1,1) = \left(\tfrac76,\tfrac56,\tfrac43\right)$.

b. $u-\operatorname{proj}_W u = \left(-\tfrac16,-\tfrac56,\tfrac23\right)$, and
$$\left(-\tfrac16,-\tfrac56,\tfrac23\right)\cdot(3,1,2) = -\tfrac12-\tfrac56+\tfrac43 = 0,$$
and similarly for $v_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q172.py` checks the projection and orthogonality.
