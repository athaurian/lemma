---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 186
question_label: "6.3 Exercise 36"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q186.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^4$ have the Euclidean inner product. Express the vector $w = (-1, 2, 6, 0)$ in the form $w = w_1+w_2$, where $w_1$ is in the space $W$ that is spanned by $u_1 = (-1, 0, 1, 2)$ and $u_2 = (0, 1, 0, 1)$, and $w_2$ is orthogonal to $W$.

## Hint

The spanning vectors are not orthogonal, so orthogonalize them first, then project.

## Solution

Gram–Schmidt: $v_1 = u_1 = (-1,0,1,2)$ and

$$v_2 = u_2-\tfrac{u_2\cdot v_1}{\|v_1\|^2}v_1 = (0,1,0,1)-\tfrac{2}{6}(-1,0,1,2) \propto (1,3,-1,1).$$

Projecting $w$: $w\cdot v_1 = 7$, $\|v_1\|^2 = 6$, $w\cdot(1,3,-1,1) = -1$, $\|(1,3,-1,1)\|^2 = 12$:

$$w_1 = \tfrac76(-1,0,1,2)-\tfrac{1}{12}(1,3,-1,1) = \left(-\tfrac54,-\tfrac14,\tfrac54,\tfrac94\right).$$

Then

$$w_2 = w-w_1 = \left(\tfrac14,\tfrac94,\tfrac{19}{4},-\tfrac94\right).$$

Check: $w_2\cdot u_1 = 0$ and $w_2\cdot u_2 = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q186.py` checks the decomposition and orthogonality.
