---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 151
question_label: "6.3 Exercise 1"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q151.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal and whether it is orthonormal with respect to the Euclidean inner product on $R^2$.

a. $(0, 1)$, $(2, 0)$

b. $\left(-\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$, $\left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$

c. $\left(-\frac{1}{\sqrt2}, -\frac{1}{\sqrt2}\right)$, $\left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$

d. $(0, 0)$, $(0, 1)$

## Hint

A set is orthogonal when all distinct pairs have zero dot product, and orthonormal when in addition every vector has norm 1.

## Solution

a. Dot product $0(2)+1(0) = 0$, so orthogonal. Norms $1$ and $2$, so not orthonormal.

b. Dot product $-\frac12+\frac12 = 0$ and both norms are $\sqrt{\frac12+\frac12} = 1$. Orthonormal.

c. Dot product $-\frac12-\frac12 = -1 \neq 0$. Neither orthogonal nor orthonormal.

d. Dot product $0$, so orthogonal. But $(0,0)$ has norm zero, so not orthonormal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q151.py` checks the dot products and norms.
