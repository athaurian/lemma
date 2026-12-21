---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 179
question_label: "6.3 Exercise 29"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q179.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, let $R^3$ have the Euclidean inner product and use the Gram–Schmidt process to transform the basis $\{u_1, u_2, u_3\}$ into an orthonormal basis.

$$u_1 = (1, 1, 1), \quad u_2 = (-1, 1, 0), \quad u_3 = (1, 2, 1)$$

## Hint

Apply the Gram–Schmidt formulas step by step and normalize at the end.

## Solution

$v_1 = (1,1,1)$. Since $u_2\cdot v_1 = 0$ and $\|v_1\|^2 = 3$,

$$v_2 = u_2 = (-1,1,0).$$

For $u_3$: $u_3\cdot v_1 = 4$, $\|v_1\|^2 = 3$, $u_3\cdot v_2 = 1$, $\|v_2\|^2 = 2$, so

$$v_3 = (1,2,1)-\tfrac43(1,1,1)-\tfrac12(-1,1,0) = \left(\tfrac16,\tfrac16,-\tfrac13\right).$$

Normalizing ($\|v_1\| = \sqrt3$, $\|v_2\| = \sqrt2$, $\|v_3\| = \tfrac{1}{\sqrt6}$):

$$q_1 = \tfrac{1}{\sqrt3}(1,1,1), \quad q_2 = \tfrac{1}{\sqrt2}(-1,1,0), \quad q_3 = \tfrac{1}{\sqrt6}(1,1,-2).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q179.py` checks orthonormality and the spans.
