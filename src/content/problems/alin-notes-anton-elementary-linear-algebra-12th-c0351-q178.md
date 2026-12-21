---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 178
question_label: "6.3 Exercise 28"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q178.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

In Exercises 27–28, let $R^2$ have the Euclidean inner product and use the Gram–Schmidt process to transform the basis $\{u_1, u_2\}$ into an orthonormal basis. Draw both sets of basis vectors in the $xy$-plane.

$$u_1 = (1, 0), \quad u_2 = (3, -5)$$

## Hint

$u_2$ is not orthogonal to $u_1$, so subtract its projection on $u_1$ first.

## Solution

$v_1 = (1,0)$. Since $\langle u_2,v_1\rangle = 3$ and $\|v_1\|^2 = 1$,

$$v_2 = (3,-5)-3(1,0) = (0,-5).$$

Normalizing gives the orthonormal basis

$$q_1 = (1,0), \quad q_2 = (0,-1).$$

![Original basis and orthonormal basis in the xy-plane](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0351-q178-fig1.svg)

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q178.py` checks orthonormality and the spans.
