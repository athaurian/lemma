---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 41
question_label: "6 Supplementary Exercise 13"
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

13. Let $\mathbf{u}$ be a vector in an inner product space $V$, and let $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n\}$ be an orthonormal basis for $V$. Show that if $\alpha_i$ is the angle between $\mathbf{u}$ and $\mathbf{v}_i$, then
$$\cos^2\alpha_1 + \cos^2\alpha_2 + \cdots + \cos^2\alpha_n = 1.$$

## Hint

Use $\cos\alpha_i = \dfrac{\langle\mathbf{u}, \mathbf{v}_i\rangle}{\|\mathbf{u}\|\|\mathbf{v}_i\|}$ and Parseval's identity $\|\mathbf{u}\|^2 = \sum_i \langle\mathbf{u}, \mathbf{v}_i\rangle^2$ for an orthonormal basis.

## Solution

Assume $\mathbf{u} \neq \mathbf{0}$ so the angles are defined. Since $\|\mathbf{v}_i\| = 1$,
$$\cos\alpha_i = \frac{\langle\mathbf{u}, \mathbf{v}_i\rangle}{\|\mathbf{u}\|\|\mathbf{v}_i\|} = \frac{\langle\mathbf{u}, \mathbf{v}_i\rangle}{\|\mathbf{u}\|}.$$
Hence
$$\sum_{i=1}^{n}\cos^2\alpha_i = \frac{1}{\|\mathbf{u}\|^2}\sum_{i=1}^{n}\langle\mathbf{u}, \mathbf{v}_i\rangle^2.$$
Because $\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$ is an orthonormal basis, $\mathbf{u} = \sum_i \langle\mathbf{u}, \mathbf{v}_i\rangle\mathbf{v}_i$ and Parseval's identity gives
$$\|\mathbf{u}\|^2 = \sum_{i=1}^{n}\langle\mathbf{u}, \mathbf{v}_i\rangle^2.$$
Therefore $\sum_i \cos^2\alpha_i = \|\mathbf{u}\|^2/\|\mathbf{u}\|^2 = 1$.
