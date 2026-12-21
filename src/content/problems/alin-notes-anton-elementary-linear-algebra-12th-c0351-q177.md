---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 177
question_label: "6.3 Exercise 27"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q177.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 27–28, let $R^2$ have the Euclidean inner product and use the Gram–Schmidt process to transform the basis $\{u_1, u_2\}$ into an orthonormal basis. Draw both sets of basis vectors in the $xy$-plane.

$$u_1 = (1, -3), \quad u_2 = (2, 2)$$

## Hint

Set $v_1 = u_1$ and $v_2 = u_2 - \frac{\langle u_2,v_1\rangle}{\|v_1\|^2}v_1$, then normalize.

## Solution

$v_1 = (1,-3)$. Since $\langle u_2,v_1\rangle = 2-6 = -4$ and $\|v_1\|^2 = 10$,

$$v_2 = (2,2)+\tfrac{2}{5}(1,-3) = \left(\tfrac{12}{5},\tfrac45\right).$$

Normalizing ($\|v_1\| = \sqrt{10}$, $\|v_2\| = \tfrac{4\sqrt{10}}{5}$):

$$q_1 = \left(\tfrac{1}{\sqrt{10}},-\tfrac{3}{\sqrt{10}}\right), \quad q_2 = \left(\tfrac{3}{\sqrt{10}},\tfrac{1}{\sqrt{10}}\right).$$

![Original basis and orthonormal basis in the xy-plane](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0351-q177-fig1.svg)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q177.py` checks orthonormality and the spans.
