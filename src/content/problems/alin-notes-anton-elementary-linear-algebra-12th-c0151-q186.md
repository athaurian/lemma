---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 34
question_label: "34"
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

34. Is it possible to have $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \operatorname{proj}_{\mathbf{u}}\mathbf{a}$? Explain.

## Hint

Write both projections explicitly and compare when the vectors could be equal.

## Solution

Yes. We have $\operatorname{proj}_{\mathbf{a}}\mathbf{u} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{a}\|^2}\mathbf{a}$ and $\operatorname{proj}_{\mathbf{u}}\mathbf{a} = \frac{\mathbf{u}\cdot\mathbf{a}}{\|\mathbf{u}\|^2}\mathbf{u}$.

If $\mathbf{u}\cdot\mathbf{a} = 0$, both projections are $\mathbf{0}$, so they are equal. This includes any orthogonal pair.

If $\mathbf{u}\cdot\mathbf{a} \neq 0$, equality forces $\frac{\mathbf{a}}{\|\mathbf{a}\|^2} = \frac{\mathbf{u}}{\|\mathbf{u}\|^2}$, so $\mathbf{a}$ and $\mathbf{u}$ are parallel. Writing $\mathbf{a} = c\mathbf{u}$ gives $\frac{c\mathbf{u}}{c^2\|\mathbf{u}\|^2} = \frac{\mathbf{u}}{\|\mathbf{u}\|^2}$, which holds exactly when $c = 1$, that is, $\mathbf{a} = \mathbf{u}$. So the equality holds precisely when $\mathbf{a} = \mathbf{u}$ or $\mathbf{a}\cdot\mathbf{u} = 0$.
