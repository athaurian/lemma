---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 191
question_label: "6.3 Exercise 41"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q191.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This exercise illustrates that the orthogonal projection resulting from Formula (12) in Theorem 6.3.4 does not depend on which orthogonal basis vectors are used.

a. Let $R^3$ have the Euclidean inner product, and let $W$ be the subspace of $R^3$ spanned by the orthogonal vectors

$$v_1 = (1, 0, 1) \quad \text{and} \quad v_2 = (0, 1, 0).$$

Show that the orthogonal vectors

$$v_1' = (1, 1, 1) \quad \text{and} \quad v_2' = (1, -2, 1)$$

span the same subspace $W$.

b. Let $u = (-3, 1, 7)$ and show that the same vector $\operatorname{proj}_W u$ results regardless of which of the bases in part (a) is used for its computation.

## Hint

Since $v_1' = v_1+v_2$ and $v_2' = v_1-2v_2$, compute the projection with each orthogonal basis.

## Solution

a. $v_1' = v_1+v_2$ and $v_2' = v_1-2v_2$ are both in $W$, and they are nonzero and orthogonal ($1-2+1 = 0$). Two independent vectors in the plane $W$ span it.

b. With the first basis: $\langle u,v_1\rangle = 4$, $\|v_1\|^2 = 2$, $\langle u,v_2\rangle = 1$, $\|v_2\|^2 = 1$:

$$\operatorname{proj}_W u = \tfrac42(1,0,1)+1(0,1,0) = (2,1,2).$$

With the second basis: $\langle u,v_1'\rangle = 5$, $\|v_1'\|^2 = 3$, $\langle u,v_2'\rangle = 2$, $\|v_2'\|^2 = 6$:

$$\operatorname{proj}_W u = \tfrac53(1,1,1)+\tfrac26(1,-2,1) = (2,1,2).$$

The results agree.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q191.py` checks both projections and the spans.
