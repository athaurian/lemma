---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 187
question_label: "6.3 Exercise 37"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q187.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^3$ have the inner product

$$\langle u, v\rangle = u_1v_1+2u_2v_2+3u_3v_3.$$

Use the Gram–Schmidt process to transform $u_1 = (1,1,1)$, $u_2 = (1,1,0)$, $u_3 = (1,0,0)$ into an orthonormal basis.

## Hint

Use this inner product in every projection formula.

## Solution

$\|u_1\|^2 = 1+2+3 = 6$, so $v_1 = (1,1,1)$.

$\langle u_2,v_1\rangle = 1+2+0 = 3$, so

$$v_2 = (1,1,0)-\tfrac36(1,1,1) = \left(\tfrac12,\tfrac12,-\tfrac12\right) \propto (1,1,-1).$$

$\langle u_3,v_1\rangle = 1$, $\langle u_3,v_2\rangle = \tfrac12$ with $\|v_2\|^2 = \tfrac14+\tfrac12+\tfrac34$... computing directly with $v_2 = (1,1,-1)$, $\|v_2\|^2 = 1+2+3 = 6$:

$$v_3 = (1,0,0)-\tfrac{1}{6}(1,1,1)-\tfrac{1/2}{6}(1,1,-1) = \left(\tfrac23,-\tfrac13,0\right) \propto (2,-1,0).$$

Norms: $\|(1,1,1)\| = \sqrt6$, $\|(1,1,-1)\| = \sqrt6$, $\|(2,-1,0)\| = \sqrt6$. Hence

$$q_1 = \tfrac{1}{\sqrt6}(1,1,1), \quad q_2 = \tfrac{1}{\sqrt6}(1,1,-1), \quad q_3 = \tfrac{1}{\sqrt6}(2,-1,0).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q187.py` checks orthonormality in the weighted inner product.
