---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 185
question_label: "6.3 Exercise 35"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q185.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R^3$ have the Euclidean inner product. The subspace of $R^3$ spanned by the vectors $u_1 = (1, 1, 1)$ and $u_2 = (2, 0, -1)$ is a plane passing through the origin. Express $w = (1, 2, 3)$ in the form $w = w_1+w_2$, where $w_1$ lies in the plane and $w_2$ is perpendicular to the plane.

## Hint

First orthogonalize the spanning vectors, then project $w$ onto the plane. The remainder is $w_2$.

## Solution

An orthogonal basis of the plane is $v_1 = u_1 = (1,1,1)$ and

$$v_2 = u_2-\frac{u_2\cdot v_1}{\|v_1\|^2}v_1 = (2,0,-1)-\tfrac13(1,1,1) = \left(\tfrac53,-\tfrac13,-\tfrac43\right) \propto (5,-1,-4).$$

Projecting $w$: $w\cdot v_1 = 6$, $\|v_1\|^2 = 3$, $w\cdot(5,-1,-4) = -9$, $\|(5,-1,-4)\|^2 = 42$. Hence

$$w_1 = 2(1,1,1)-\tfrac{9}{42}(5,-1,-4) = \left(\tfrac{13}{14},\tfrac{31}{14},\tfrac{20}{7}\right).$$

Then

$$w_2 = w-w_1 = \left(\tfrac{1}{14},-\tfrac{3}{14},\tfrac17\right).$$

Check: $w_2\cdot u_1 = \tfrac{1-3+2}{14} = 0$ and $w_2\cdot u_2 = \tfrac{2-2}{14} = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q185.py` checks the decomposition and orthogonality.
