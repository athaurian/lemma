---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 200
question_label: "6.3 Exercise 50"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q200.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In the Remark following Example 8 we discussed two alternative ways to perform the calculations in the Gram–Schmidt process: normalizing each orthogonal basis vector as soon as it is calculated and scaling the orthogonal basis vectors at each step to eliminate fractions. Try these methods in Example 8.

## Hint

Example 8 orthogonalizes $u_1 = (1,1,1)$, $u_2 = (0,1,1)$, $u_3 = (0,0,1)$ in $R^3$.

## Solution

Normalizing at every step:

$$q_1 = \tfrac{1}{\sqrt3}(1,1,1), \quad v_2 = u_2-\tfrac{2}{\sqrt3}q_1 = \left(-\tfrac23,\tfrac13,\tfrac13\right), \quad q_2 = \tfrac{1}{\sqrt6}(-2,1,1),$$

$$v_3 = u_3-\tfrac{1}{\sqrt3}q_1-\tfrac{1}{\sqrt6}q_2 = \left(0,-\tfrac12,\tfrac12\right), \quad q_3 = \tfrac{1}{\sqrt2}(0,-1,1).$$

Scaling at every step:

$$v_1 = (1,1,1), \quad v_2 = \left(-\tfrac23,\tfrac13,\tfrac13\right) \to (-2,1,1), \quad v_3 = \left(0,-\tfrac12,\tfrac12\right) \to (0,-1,1).$$

Both routes produce the same orthonormal basis as Example 8, up to signs:

$$\left\{\tfrac{1}{\sqrt3}(1,1,1),\ \tfrac{1}{\sqrt6}(-2,1,1),\ \tfrac{1}{\sqrt2}(0,-1,1)\right\}.$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q200.py` checks that all three variants yield the same orthonormal basis.
