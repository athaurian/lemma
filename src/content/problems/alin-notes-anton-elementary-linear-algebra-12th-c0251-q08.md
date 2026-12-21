---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 8
question_label: "4.4 Exercise 11"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For which real values of $\lambda$ do the following vectors form a linearly dependent set in $\mathbb{R}^3$?
$$\mathbf{v}_1 = \left(\lambda, -\tfrac{1}{2}, -\tfrac{1}{2}\right), \quad \mathbf{v}_2 = \left(-\tfrac{1}{2}, \lambda, -\tfrac{1}{2}\right), \quad \mathbf{v}_3 = \left(-\tfrac{1}{2}, -\tfrac{1}{2}, \lambda\right)$$

## Hint

The set is linearly dependent exactly when the determinant of the matrix with these columns vanishes.

## Solution

Let $A$ be the matrix with columns $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$. Adding the last two rows to the first multiplies nothing but reveals a factor: each row sum is $\lambda - 1$, so $\lambda - 1$ is an eigenvalue with eigenvector $(1,1,1)$. On the subspace orthogonal to $(1,1,1)$ the matrix acts as $\left(\lambda + \tfrac{1}{2}\right)I$, since the off-diagonal entries are all $-\tfrac{1}{2}$. Hence
$$\det(A) = (\lambda - 1)\left(\lambda + \tfrac{1}{2}\right)^2.$$
The vectors are linearly dependent exactly when $\det(A) = 0$, that is, for
$$\lambda = 1 \quad \text{or} \quad \lambda = -\tfrac{1}{2}.$$
