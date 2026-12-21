---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 152
question_label: "6.3 Exercise 2"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q152.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the set of vectors is orthogonal and whether it is orthonormal with respect to the Euclidean inner product on $R^3$.

a. $\left(\frac{1}{\sqrt2}, 0, \frac{1}{\sqrt2}\right)$, $\left(\frac{1}{\sqrt3}, \frac{1}{\sqrt3}, -\frac{1}{\sqrt3}\right)$, $\left(-\frac{1}{\sqrt2}, 0, \frac{1}{\sqrt2}\right)$

b. $\left(\frac23, -\frac23, \frac13\right)$, $\left(\frac23, \frac13, -\frac23\right)$, $\left(\frac13, \frac23, \frac23\right)$

c. $(1, 0, 0)$, $\left(0, \frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$, $(0, 0, 1)$

d. $\left(\frac{1}{\sqrt6}, \frac{1}{\sqrt6}, -\frac{2}{\sqrt6}\right)$, $\left(\frac{1}{\sqrt2}, -\frac{1}{\sqrt2}, 0\right)$

## Hint

Check all pairwise dot products and all norms.

## Solution

a. The second and third vectors have dot product $-\frac{1}{\sqrt6}+0-\frac{1}{\sqrt6} = -\frac{2}{\sqrt6} \neq 0$. Not orthogonal (all norms are 1).

b. All vectors have norm 1 and all pairwise dot products vanish (for example $\frac49-\frac29-\frac29 = 0$). Orthonormal.

c. The second and third vectors have dot product $\frac{1}{\sqrt2} \neq 0$. Not orthogonal (norms are 1).

d. Dot product $\frac{1}{\sqrt{12}}-\frac{1}{\sqrt{12}}+0 = 0$ and both norms are 1. Orthonormal.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q152.py` checks the dot products and norms.
