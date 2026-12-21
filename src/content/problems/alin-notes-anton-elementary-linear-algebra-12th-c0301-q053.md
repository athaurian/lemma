---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q053"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 53
question_label: "Chapter 4 Supplementary Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q053.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a. Express $\mathbf{v} = (1, 1)$ as a linear combination of $\mathbf{v}_1 = (1, -1)$, $\mathbf{v}_2 = (3, 0)$, and $\mathbf{v}_3 = (2, 1)$ in two different ways.

b. Explain why this does not violate Theorem 4.5.1.

## Hint

Set $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{v}$ and choose two different free values for one coefficient. Then check whether $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a basis of $\mathbb{R}^2$.

## Solution

**a.** Solving $c_1(1, -1) + c_2(3, 0) + c_3(2, 1) = (1, 1)$ gives $-c_1 + c_3 = 1$ and $c_1 + 3c_2 + 2c_3 = 1$, that is, $c_3 = 1 + c_1$ and $c_2 = -\tfrac{1}{3} - c_1$. Two choices:

- $c_1 = -\tfrac{1}{3}$, $c_2 = 0$, $c_3 = \tfrac{2}{3}$:
$$\mathbf{v} = -\tfrac{1}{3}(1, -1) + \tfrac{2}{3}(2, 1).$$
- $c_1 = -1$, $c_2 = \tfrac{2}{3}$, $c_3 = 0$:
$$\mathbf{v} = -1(1, -1) + \tfrac{2}{3}(3, 0).$$

Both are valid, since $-\tfrac{1}{3}(1, -1) + \tfrac{2}{3}(2, 1) = (\tfrac{4}{3} - \tfrac{1}{3},\ \tfrac{2}{3} + \tfrac{1}{3}) = (1, 1)$ and $-1(1, -1) + \tfrac{2}{3}(3, 0) = (-1 + 2,\ 1) = (1, 1)$.

**b.** Theorem 4.5.1 guarantees a unique representation only when the spanning set is a basis. Here the three vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ lie in the two-dimensional space $\mathbb{R}^2$, so they are linearly dependent and do not form a basis. Indeed $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = (1 - 3 + 2,\ -1 + 0 + 1) = (0, 0)$, and this dependence is exactly what produces infinitely many representations.
