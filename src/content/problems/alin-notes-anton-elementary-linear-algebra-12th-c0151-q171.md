---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q171.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

19. $\mathbf{u} = (2, 1, 1, 2)$, $\mathbf{a} = (4, -4, 2, -2)$

## Hint

The component along $\mathbf{a}$ is $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{a}\|^2}\mathbf{a}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 8 - 4 + 2 - 4 = 2$ and $\|\mathbf{a}\|^2 = 16 + 16 + 4 + 4 = 40$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{2}{40}(4, -4, 2, -2) = \left(\frac{1}{5}, -\frac{1}{5}, \frac{1}{10}, -\frac{1}{10}\right).$$

The orthogonal component is

$$\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \left(\frac{9}{5}, \frac{6}{5}, \frac{9}{10}, \frac{21}{10}\right).$$
