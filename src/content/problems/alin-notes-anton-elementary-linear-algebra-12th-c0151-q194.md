---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 42
question_label: "42"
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

42. Let $\mathbf{u}$ and $\mathbf{v}$ be nonzero vectors in 2- or 3-space, and let $k = \|\mathbf{u}\|$ and $l = \|\mathbf{v}\|$. Prove that the vector $\mathbf{w} = l\mathbf{u} + k\mathbf{v}$ bisects the angle between $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Show that the cosine of the angle between $\mathbf{w}$ and $\mathbf{u}$ equals the cosine of the angle between $\mathbf{w}$ and $\mathbf{v}$.

## Solution

Let $\theta_{\mathbf{u}}$ be the angle between $\mathbf{w}$ and $\mathbf{u}$, and $\theta_{\mathbf{v}}$ the angle between $\mathbf{w}$ and $\mathbf{v}$. Since $k = \|\mathbf{u}\|$ and $l = \|\mathbf{v}\|$,

$$\mathbf{w}\cdot\mathbf{u} = l\|\mathbf{u}\|^2 + k(\mathbf{v}\cdot\mathbf{u}) = \|\mathbf{v}\|\|\mathbf{u}\|^2 + \|\mathbf{u}\|(\mathbf{v}\cdot\mathbf{u}) = \|\mathbf{u}\|(\|\mathbf{u}\|\|\mathbf{v}\| + \mathbf{v}\cdot\mathbf{u}),$$

and, symmetrically,

$$\mathbf{w}\cdot\mathbf{v} = \|\mathbf{v}\|(\|\mathbf{u}\|\|\mathbf{v}\| + \mathbf{u}\cdot\mathbf{v}).$$

Hence

$$\cos\theta_{\mathbf{u}} = \frac{\mathbf{w}\cdot\mathbf{u}}{\|\mathbf{w}\|\|\mathbf{u}\|} = \frac{\|\mathbf{u}\|\|\mathbf{v}\| + \mathbf{u}\cdot\mathbf{v}}{\|\mathbf{w}\|}, \qquad \cos\theta_{\mathbf{v}} = \frac{\mathbf{w}\cdot\mathbf{v}}{\|\mathbf{w}\|\|\mathbf{v}\|} = \frac{\|\mathbf{u}\|\|\mathbf{v}\| + \mathbf{u}\cdot\mathbf{v}}{\|\mathbf{w}\|}.$$

The cosines are equal, and both angles lie in $[0, \pi]$, so $\theta_{\mathbf{u}} = \theta_{\mathbf{v}}$: $\mathbf{w}$ bisects the angle.
