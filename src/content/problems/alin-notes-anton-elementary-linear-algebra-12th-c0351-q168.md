---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 168
question_label: "6.3 Exercise 18"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q168.py"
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

$$u = (3, -1), \quad v = (3, 4)$$

## Hint

Use $\operatorname{proj}_W u = \frac{\langle u,v\rangle}{\|v\|^2}v$.

## Solution

$\langle u,v\rangle = 9-4 = 5$ and $\|v\|^2 = 25$.

a. $\operatorname{proj}_W u = \tfrac{5}{25}(3,4) = \left(\tfrac35,\tfrac45\right)$.

b. $u-\operatorname{proj}_W u = \left(\tfrac{12}{5},-\tfrac95\right)$, and $\left(\tfrac{12}{5},-\tfrac95\right)\cdot(3,4) = \tfrac{36}{5}-\tfrac{36}{5} = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q168.py` checks the projection and orthogonality.
