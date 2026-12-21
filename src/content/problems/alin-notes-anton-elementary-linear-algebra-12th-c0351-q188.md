---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 188
question_label: "6.3 Exercise 38"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q188.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 389 / book p. 375)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Verify that the set of vectors $\{(1,0),(0,1)\}$ is orthogonal with respect to the inner product $\langle u, v\rangle = 4u_1v_1+u_2v_2$ on $R^2$, then convert it to an orthonormal set by normalizing the vectors.

## Hint

Compute the norms from the given inner product.

## Solution

$\langle (1,0),(0,1)\rangle = 0$, so the set is orthogonal. The norms are

$$\|(1,0)\| = \sqrt{4} = 2, \quad \|(0,1)\| = \sqrt{1} = 1,$$

so the normalized set is $\left\{\left(\tfrac12,0\right),(0,1)\right\}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q188.py` checks orthogonality and unit length.
