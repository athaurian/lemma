---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 48
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q200.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 197 / book p. 183)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Express the vector $\mathbf{u} = (2, 3, 1, 2)$ in the form $\mathbf{u} = \mathbf{w}_1 + \mathbf{w}_2$, where $\mathbf{w}_1$ is a scalar multiple of $\mathbf{a} = (-1, 0, 2, 1)$ and $\mathbf{w}_2$ is orthogonal to $\mathbf{a}$.

## Hint

$\mathbf{w}_1$ is the orthogonal projection of $\mathbf{u}$ on $\mathbf{a}$, and $\mathbf{w}_2 = \mathbf{u} - \mathbf{w}_1$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = -2 + 0 + 2 + 2 = 2$ and $\|\mathbf{a}\|^2 = 1 + 0 + 4 + 1 = 6$, so

$$\mathbf{w}_1 = \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{2}{6}(-1, 0, 2, 1) = \left(-\frac{1}{3}, 0, \frac{2}{3}, \frac{1}{3}\right).$$

Then

$$\mathbf{w}_2 = \mathbf{u} - \mathbf{w}_1 = \left(\frac{7}{3}, 3, \frac{1}{3}, \frac{5}{3}\right),$$

and $\mathbf{w}_2\cdot\mathbf{a} = -\frac{7}{3} + 0 + \frac{2}{3} + \frac{5}{3} = 0$, as required.
