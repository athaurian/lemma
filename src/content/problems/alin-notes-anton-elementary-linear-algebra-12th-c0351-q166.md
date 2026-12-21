---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.3 (Gram-Schmidt Process; QR-Decomposition)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 166
question_label: "6.3 Exercise 16"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q166.py"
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

$$u = (2, 3), \quad v = \left(\tfrac{5}{13}, \tfrac{12}{13}\right)$$

## Hint

Use $\operatorname{proj}_W u = \frac{\langle u,v\rangle}{\|v\|^2}v$.

## Solution

Here $\|v\| = 1$ and $\langle u,v\rangle = \tfrac{10}{13}+\tfrac{36}{13} = \tfrac{46}{13}$.

a. $\operatorname{proj}_W u = \tfrac{46}{13}\left(\tfrac{5}{13},\tfrac{12}{13}\right) = \left(\tfrac{230}{169},\tfrac{552}{169}\right)$.

b. $u-\operatorname{proj}_W u = \left(\tfrac{338-230}{169}, \tfrac{507-552}{169}\right) = \left(\tfrac{108}{169},-\tfrac{45}{169}\right)$, and its dot product with $v$ is $\tfrac{540-540}{2197} = 0$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q166.py` checks the projection and orthogonality.
