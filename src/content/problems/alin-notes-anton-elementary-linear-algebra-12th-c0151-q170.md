---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q170.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

18. $\mathbf{u} = (2, 0, 1)$, $\mathbf{a} = (1, 2, 3)$

## Hint

The component along $\mathbf{a}$ is $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{a}\|^2}\mathbf{a}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 2 + 0 + 3 = 5$ and $\|\mathbf{a}\|^2 = 1 + 4 + 9 = 14$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{5}{14}(1, 2, 3) = \left(\frac{5}{14}, \frac{5}{7}, \frac{15}{14}\right).$$

The orthogonal component is

$$\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \left(\frac{23}{14}, -\frac{5}{7}, -\frac{1}{14}\right).$$
