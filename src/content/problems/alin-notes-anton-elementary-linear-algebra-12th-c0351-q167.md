---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 167
question_label: "6.3 Exercise 17"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q167.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 388 / book p. 374)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–18, let $R^2$ have the Euclidean inner product.

a. Find the orthogonal projection of $u$ onto the line spanned by the vector $v$.

b. Find the component of $u$ orthogonal to the line spanned by the vector $v$, and confirm that this component is orthogonal to the line.

$$u = (2, 3), \quad v = \left(\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2}\right)$$

## Hint

$v$ is a unit vector, so the projection is simply $\langle u,v\rangle v$.

## Solution

$\langle u,v\rangle = \tfrac{5}{\sqrt2}$ and $\|v\| = 1$.

a. $\operatorname{proj}_W u = \tfrac{5}{\sqrt2}\left(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2}\right) = \left(\tfrac52,\tfrac52\right)$.

b. $u-\operatorname{proj}_W u = \left(-\tfrac12,\tfrac12\right)$, and $\left(-\tfrac12,\tfrac12\right)\cdot\left(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2}\right) = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q167.py` checks the projection and orthogonality.
