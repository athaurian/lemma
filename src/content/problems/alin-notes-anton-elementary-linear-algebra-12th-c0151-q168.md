---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q168.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

16. $\mathbf{u} = (-1, -2)$, $\mathbf{a} = (-2, 3)$

## Hint

The component along $\mathbf{a}$ is $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{a}\|^2}\mathbf{a}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 2 - 6 = -4$ and $\|\mathbf{a}\|^2 = 4 + 9 = 13$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = -\frac{4}{13}(-2, 3) = \left(\frac{8}{13}, -\frac{12}{13}\right).$$

The orthogonal component is

$$\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \left(-1 - \frac{8}{13}, -2 + \frac{12}{13}\right) = \left(-\frac{21}{13}, -\frac{14}{13}\right).$$
