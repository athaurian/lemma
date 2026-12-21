---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 68
question_label: "8.1 Exercise 4"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q68.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : \mathbb{R}^{3} \to \mathbb{R}^{3}$, where $\mathbf{v}_0$ is a fixed vector in $\mathbb{R}^{3}$ and $T(\mathbf{u}) = \mathbf{u} \times \mathbf{v}_0$.

## Hint

Use the bilinearity of the cross product, and recall $\mathbf{u} \times \mathbf{v}_0 = \mathbf{0}$ exactly when $\mathbf{u}$ and $\mathbf{v}_0$ are parallel.

## Solution

The map is **linear**, since the cross product is linear in its first argument:
$$T(\mathbf{u}+\mathbf{w}) = (\mathbf{u}+\mathbf{w}) \times \mathbf{v}_0 = \mathbf{u} \times \mathbf{v}_0 + \mathbf{w} \times \mathbf{v}_0 = T(\mathbf{u})+T(\mathbf{w}), \qquad T(k\mathbf{u}) = (k\mathbf{u}) \times \mathbf{v}_0 = k(\mathbf{u} \times \mathbf{v}_0) = kT(\mathbf{u}).$$

For $\mathbf{v}_0 \neq \mathbf{0}$, the kernel is $\{\mathbf{u} : \mathbf{u} \times \mathbf{v}_0 = \mathbf{0}\} = \operatorname{span}\{\mathbf{v}_0\}$, the line through the origin in the direction of $\mathbf{v}_0$. If $\mathbf{v}_0 = \mathbf{0}$ then the kernel is all of $\mathbb{R}^{3}$.
