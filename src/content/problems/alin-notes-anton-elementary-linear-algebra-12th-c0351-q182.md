---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 182
question_label: "6.3 Exercise 32"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q182.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^3$ have the Euclidean inner product. Find an orthonormal basis for the subspace spanned by $(0, 1, 2)$, $(-1, 0, 1)$, $(-1, 1, 3)$.

## Hint

Apply Gram–Schmidt and notice when a vector becomes zero.

## Solution

$v_1 = (0,1,2)$. Since $(-1,0,1)\cdot v_1 = 2$ and $\|v_1\|^2 = 5$,

$$v_2 = (-1,0,1)-\tfrac25(0,1,2) = \left(-1,-\tfrac25,\tfrac15\right) \propto (-5,-2,1).$$

For the third vector, $(-1,1,3)\cdot v_1 = 7$ and $(-1,1,3)\cdot(-5,-2,1) = 5-2+3 = 6$, and a direct computation gives $v_3 = 0$. The three vectors span only a 2-dimensional subspace, with orthonormal basis

$$\left\{\tfrac{1}{\sqrt5}(0,1,2),\ \tfrac{1}{\sqrt{30}}(-5,-2,1)\right\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q182.py` checks orthonormality, the spans, and the dependence of the third vector.
