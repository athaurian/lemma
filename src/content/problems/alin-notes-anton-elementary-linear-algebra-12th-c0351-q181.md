---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 181
question_label: "6.3 Exercise 31"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q181.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^4$ have the Euclidean inner product. Use the Gram–Schmidt process to transform the basis $\{u_1, u_2, u_3, u_4\}$ into an orthonormal basis.

$$u_1 = (0, 2, 1, 0), \quad u_2 = (1, -1, 0, 0), \quad u_3 = (1, 2, 0, -1), \quad u_4 = (1, 0, 0, 1)$$

## Hint

Work one vector at a time, subtracting its projections on all previous orthogonal vectors.

## Solution

The orthogonal basis produced by Gram–Schmidt is

$$v_1 = (0,2,1,0), \quad v_2 \propto (5,-1,2,0), \quad v_3 \propto (1,1,-2,-2), \quad v_4 \propto (1,1,-2,3),$$

with norms $\sqrt5$, $\sqrt{30}$, $\sqrt{10}$, $\sqrt{15}$. One orthonormal basis is therefore

$$q_1 = \tfrac{1}{\sqrt5}(0,2,1,0), \quad q_2 = \tfrac{1}{\sqrt{30}}(5,-1,2,0), \quad q_3 = \tfrac{1}{\sqrt{10}}(1,1,-2,-2), \quad q_4 = \tfrac{1}{\sqrt{15}}(1,1,-2,3).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q181.py` checks orthonormality and the spans.
