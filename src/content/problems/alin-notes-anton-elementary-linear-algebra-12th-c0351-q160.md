---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 160
question_label: "6.3 Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q160.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that the vectors

$$v_1 = (1, -1, 2, -1), \quad v_2 = (-2, 2, 3, 2), \quad v_3 = (1, 2, 0, -1), \quad v_4 = (1, 0, 0, 1)$$

form an orthogonal basis for $R^4$ with respect to the Euclidean inner product, and then use Theorem 6.3.2(a) to express the vector $u = (1, 1, 1, 1)$ as a linear combination of $v_1$, $v_2$, $v_3$, and $v_4$.

## Hint

Compute $\|v_i\|^2$ and $\langle u,v_i\rangle$ for each basis vector.

## Solution

All pairwise dot products vanish, for example $v_1\cdot v_2 = -2-2+6-2 = 0$, and the four nonzero vectors in $R^4$ form a basis. The squared norms are

$$\|v_1\|^2 = 7, \quad \|v_2\|^2 = 21, \quad \|v_3\|^2 = 6, \quad \|v_4\|^2 = 2,$$

and the inner products with $u$ are

$$\langle u,v_1\rangle = 1, \quad \langle u,v_2\rangle = 5, \quad \langle u,v_3\rangle = 2, \quad \langle u,v_4\rangle = 2.$$

Hence

$$u = \tfrac17v_1 + \tfrac{5}{21}v_2 + \tfrac13v_3 + v_4.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q160.py` checks orthogonality and the reconstruction.
