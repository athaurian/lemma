---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 171
question_label: "6.3 Exercise 21"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q171.py"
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

$$u = (1, 0, 3), \quad v_1 = (1, -2, 1), \quad v_2 = (2, 1, 0)$$

## Hint

The vectors are orthogonal but not unit, so use $\operatorname{proj}_W u = \frac{\langle u,v_1\rangle}{\|v_1\|^2}v_1+\frac{\langle u,v_2\rangle}{\|v_2\|^2}v_2$.

## Solution

$\langle u,v_1\rangle = 4$, $\|v_1\|^2 = 6$, $\langle u,v_2\rangle = 2$, $\|v_2\|^2 = 5$.

a. $\operatorname{proj}_W u = \tfrac46(1,-2,1)+\tfrac25(2,1,0) = \left(\tfrac{22}{15},-\tfrac{14}{15},\tfrac23\right)$.

b. $u-\operatorname{proj}_W u = \left(-\tfrac{7}{15},\tfrac{14}{15},\tfrac73\right)$, which is orthogonal to $v_1$ and $v_2$:
$$\left(-\tfrac{7}{15},\tfrac{14}{15},\tfrac73\right)\cdot(1,-2,1) = -\tfrac{7}{15}-\tfrac{28}{15}+\tfrac{35}{15} = 0,$$
and similarly for $v_2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q171.py` checks the projection and orthogonality.
