---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 173
question_label: "6.3 Exercise 23"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q173.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, the vectors $v_1$ and $v_2$ are orthogonal with respect to the Euclidean inner product on $R^4$. Find the orthogonal projection of $b = (1, 2, 0, -2)$ on the subspace $W$ spanned by these vectors.

$$v_1 = (1, 1, 1, 1), \quad v_2 = (1, 1, -1, -1)$$

## Hint

$\operatorname{proj}_W b = \frac{\langle b,v_1\rangle}{\|v_1\|^2}v_1+\frac{\langle b,v_2\rangle}{\|v_2\|^2}v_2$.

## Solution

$\langle b,v_1\rangle = 1+2+0-2 = 1$, $\langle b,v_2\rangle = 1+2+0+2 = 5$, and $\|v_1\|^2 = \|v_2\|^2 = 4$. Hence

$$\operatorname{proj}_W b = \tfrac14(1,1,1,1)+\tfrac54(1,1,-1,-1) = \left(\tfrac32,\tfrac32,-1,-1\right).$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q173.py` checks the projection.
