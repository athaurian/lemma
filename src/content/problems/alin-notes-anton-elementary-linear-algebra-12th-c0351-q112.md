---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 112
question_label: "6.2 Exercise 17"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q112.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 372 / book p. 358)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Do there exist scalars $k$ and $l$ such that the vectors

$$p_1 = 2+kx+6x^2, \quad p_2 = l+5x+3x^2, \quad p_3 = 1+2x+3x^2$$

are mutually orthogonal with respect to the standard inner product on $P_2$?

## Hint

Impose $\langle p_1,p_3\rangle = 0$ and $\langle p_2,p_3\rangle = 0$ first, then check the third pair.

## Solution

$\langle p_1,p_3\rangle = 2+2k+18 = 20+2k$, so we need $k = -10$.

$\langle p_2,p_3\rangle = l+10+9 = l+19$, so we need $l = -19$.

With these values, $p_1 = 2-10x+6x^2$ and $p_2 = -19+5x+3x^2$, and

$$\langle p_1,p_2\rangle = -38-50+18 = -70 \neq 0.$$

Hence no such scalars exist: the first two conditions force a nonzero inner product for the remaining pair.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q112.py` checks the forced values and the nonzero inner product.
