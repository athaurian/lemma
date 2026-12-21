---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 157
question_label: "6.3 Exercise 7"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q157.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that the vectors

$$v_1 = \left(-\tfrac35, \tfrac45, 0\right), \quad v_2 = \left(\tfrac45, \tfrac35, 0\right), \quad v_3 = (0, 0, 1)$$

form an orthonormal basis for $R^3$ with respect to the Euclidean inner product, and then use Theorem 6.3.2(b) to express the vector $u = (1, -2, 2)$ as a linear combination of $v_1$, $v_2$, and $v_3$.

## Hint

For an orthonormal basis, $u = \langle u,v_1\rangle v_1+\langle u,v_2\rangle v_2+\langle u,v_3\rangle v_3$.

## Solution

Each vector has norm 1 and the pairwise dot products are zero:

$$v_1\cdot v_2 = -\tfrac{12}{25}+\tfrac{12}{25} = 0, \quad v_1\cdot v_3 = 0, \quad v_2\cdot v_3 = 0.$$

The coefficients are

$$\langle u,v_1\rangle = -\tfrac35-\tfrac85 = -\tfrac{11}{5}, \quad \langle u,v_2\rangle = \tfrac45-\tfrac65 = -\tfrac25, \quad \langle u,v_3\rangle = 2.$$

Hence

$$u = -\tfrac{11}{5}v_1 - \tfrac25v_2 + 2v_3.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q157.py` checks orthonormality and the reconstruction.
