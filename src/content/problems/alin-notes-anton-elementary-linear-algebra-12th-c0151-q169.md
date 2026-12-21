---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q169.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

17. $\mathbf{u} = (3, 1, -7)$, $\mathbf{a} = (1, 0, 5)$

## Hint

The component along $\mathbf{a}$ is $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{a}\|^2}\mathbf{a}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 3 + 0 - 35 = -32$ and $\|\mathbf{a}\|^2 = 1 + 0 + 25 = 26$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = -\frac{32}{26}(1, 0, 5) = \left(-\frac{16}{13}, 0, -\frac{80}{13}\right).$$

The orthogonal component is

$$\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \left(3 + \frac{16}{13}, 1, -7 + \frac{80}{13}\right) = \left(\frac{55}{13}, 1, -\frac{11}{13}\right).$$
