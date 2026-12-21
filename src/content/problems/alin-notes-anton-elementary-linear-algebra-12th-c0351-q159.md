---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 159
question_label: "6.3 Exercise 9"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q159.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that the vectors

$$v_1 = (2, -2, 1), \quad v_2 = (2, 1, -2), \quad v_3 = (1, 2, 2)$$

form an orthogonal basis for $R^3$ with respect to the Euclidean inner product, and then use Theorem 6.3.2(a) to express the vector $u = (-1, 0, 2)$ as a linear combination of $v_1$, $v_2$, and $v_3$.

## Hint

For an orthogonal basis, the coefficients are $\frac{\langle u,v_i\rangle}{\|v_i\|^2}$.

## Solution

Pairwise dot products: $4-2-2 = 0$, $2-4+2 = 0$, $2+2-4 = 0$, so the vectors are orthogonal, and all three are nonzero, hence they form a basis of $R^3$. Each has norm $\sqrt{9} = 3$. The coefficients are

$$\frac{\langle u,v_1\rangle}{9} = \frac{-2+0+2}{9} = 0, \quad \frac{\langle u,v_2\rangle}{9} = \frac{-2+0-4}{9} = -\tfrac23, \quad \frac{\langle u,v_3\rangle}{9} = \frac{-1+0+4}{9} = \tfrac13.$$

Hence

$$u = 0\,v_1 - \tfrac23v_2 + \tfrac13v_3.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q159.py` checks orthogonality and the reconstruction.
