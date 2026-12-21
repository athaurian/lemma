---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 38
question_label: "6 Supplementary Exercise 10"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. If $\mathbf{u}$ and $\mathbf{v}$ are vectors in an inner product space $V$, then $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{u} - \mathbf{v}$ can be regarded as sides of a “triangle” in $V$ (see the accompanying figure). Prove that the law of cosines holds for any such triangle, that is,
$$\|\mathbf{u} - \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 - 2\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$$
where $\theta$ is the angle between $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Expand $\|\mathbf{u} - \mathbf{v}\|^2$ and use the definition $\cos\theta = \dfrac{\langle\mathbf{u}, \mathbf{v}\rangle}{\|\mathbf{u}\|\|\mathbf{v}\|}$.

## Solution

Expanding,
$$\|\mathbf{u} - \mathbf{v}\|^2 = \langle\mathbf{u} - \mathbf{v}, \mathbf{u} - \mathbf{v}\rangle = \|\mathbf{u}\|^2 - 2\langle\mathbf{u}, \mathbf{v}\rangle + \|\mathbf{v}\|^2.$$
By definition of the angle $\theta$ between nonzero $\mathbf{u}$ and $\mathbf{v}$,
$$\langle\mathbf{u}, \mathbf{v}\rangle = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta,$$
so substituting gives
$$\|\mathbf{u} - \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2 - 2\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta.$$
When one of the vectors is zero both sides are trivially equal, so the result holds for all $\mathbf{u}, \mathbf{v}$.
