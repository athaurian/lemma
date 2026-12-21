---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 180
question_label: "6.3 Exercise 30"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q180.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, let $R^3$ have the Euclidean inner product and use the Gram–Schmidt process to transform the basis $\{u_1, u_2, u_3\}$ into an orthonormal basis.

$$u_1 = (1, 0, 0), \quad u_2 = (3, 7, -2), \quad u_3 = (0, 4, 1)$$

## Hint

$u_1$ is already a unit vector, so only $u_2$ and $u_3$ need orthogonalizing.

## Solution

$v_1 = (1,0,0)$. Since $u_2\cdot v_1 = 3$ and $\|v_1\|^2 = 1$,

$$v_2 = (3,7,-2)-3(1,0,0) = (0,7,-2).$$

For $u_3$: $u_3\cdot v_1 = 0$, $u_3\cdot v_2 = 28-2 = 26$, $\|v_2\|^2 = 53$, so

$$v_3 = (0,4,1)-\tfrac{26}{53}(0,7,-2) = \left(0,\tfrac{30}{53},\tfrac{105}{53}\right) \propto (0,2,7).$$

Normalizing ($\|v_1\| = 1$, $\|(0,7,-2)\| = \sqrt{53}$, $\|(0,2,7)\| = \sqrt{53}$):

$$q_1 = (1,0,0), \quad q_2 = \tfrac{1}{\sqrt{53}}(0,7,-2), \quad q_3 = \tfrac{1}{\sqrt{53}}(0,2,7).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q180.py` checks orthonormality and the spans.
