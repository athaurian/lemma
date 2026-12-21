---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

30. a. Show that $\mathbf{v} = (a, b)$ and $\mathbf{w} = (-b, a)$ are orthogonal vectors.

b. Use the result in part (a) to find two vectors that are orthogonal to $\mathbf{v} = (2, -3)$.

c. Find two unit vectors that are orthogonal to $\mathbf{v} = (-3, 4)$.

## Hint

Two vectors in $R^2$ are orthogonal when their dot product is zero.

## Solution

a. $\mathbf{v}\cdot\mathbf{w} = a(-b) + ba = -ab + ab = 0$, so they are orthogonal.

b. With $a = 2$ and $b = -3$, the vector $(-b, a) = (3, 2)$ is orthogonal to $(2, -3)$. Any nonzero multiple also works, for example $(-3, -2)$. Check: $2(3) + (-3)(2) = 0$.

c. With $a = -3$ and $b = 4$, the vector $(4, 3)$ is orthogonal to $(-3, 4)$, and its norm is $5$. The two unit vectors are $\pm\frac{1}{5}(4, 3) = \left(\frac{4}{5}, \frac{3}{5}\right)$ and $\left(-\frac{4}{5}, -\frac{3}{5}\right)$.
