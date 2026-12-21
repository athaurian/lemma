---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 163
question_label: "7.4 Exercise 7"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q163.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the method of Example 2 to find the maximum and minimum values of $xy$ subject to the constraint $4x^2 + 8y^2 = 16$.

## Hint

Substitute $u = 2x$ and $v = 2\sqrt{2}y$ to turn the constraint into $u^2 + v^2 = 16$, then optimize $\frac{uv}{4\sqrt{2}}$.

## Solution

Let $u = 2x$ and $v = 2\sqrt{2}y$. Then
$$u^2 + v^2 = 4x^2 + 8y^2 = 16, \qquad xy = \frac{uv}{4\sqrt{2}}.$$
The form $uv$ has matrix $\begin{bmatrix} 0 & 1/2 \\ 1/2 & 0 \end{bmatrix}$ with eigenvalues $\pm\frac{1}{2}$, so on the circle $u^2 + v^2 = 16$ it has maximum $16 \cdot \frac{1}{2} = 8$ and minimum $-8$. Therefore $xy$ has
$$\text{maximum } \frac{8}{4\sqrt{2}} = \sqrt{2}, \qquad \text{minimum } -\sqrt{2}.$$
The maximum occurs at $(x, y) = (\sqrt{2}, 1)$ and $(-\sqrt{2}, -1)$, where $u = v = \pm 2\sqrt{2}$. The minimum occurs at $(x, y) = (\sqrt{2}, -1)$ and $(-\sqrt{2}, 1)$, where $u = -v = \pm 2\sqrt{2}$.
