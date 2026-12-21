---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q172.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-20, find the vector component of $\mathbf{u}$ along $\mathbf{a}$ and the vector component of $\mathbf{u}$ orthogonal to $\mathbf{a}$.

20. $\mathbf{u} = (5, 0, -3, 7)$, $\mathbf{a} = (2, 1, -1, -1)$

## Hint

The component along $\mathbf{a}$ is $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{a}\|^2}\mathbf{a}$, and the orthogonal component is $\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u}$.

## Solution

$\mathbf{u}\cdot\mathbf{a} = 10 + 0 + 3 - 7 = 6$ and $\|\mathbf{a}\|^2 = 4 + 1 + 1 + 1 = 7$, so

$$\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{6}{7}(2, 1, -1, -1) = \left(\frac{12}{7}, \frac{6}{7}, -\frac{6}{7}, -\frac{6}{7}\right).$$

The orthogonal component is

$$\mathbf{u} - \operatorname{proj}_{\mathbf{a}}\mathbf{u} = \left(\frac{23}{7}, -\frac{6}{7}, -\frac{15}{7}, \frac{55}{7}\right).$$
