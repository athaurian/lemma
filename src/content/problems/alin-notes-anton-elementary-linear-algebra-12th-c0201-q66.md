---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q66"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 66
question_label: "36"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $\theta$ is the angle between $\mathbf{u}$ and $\mathbf{v}$ and $\mathbf{u} \cdot \mathbf{v} \neq 0$, then
$$\tan \theta = \frac{\|\mathbf{u} \times \mathbf{v}\|}{\mathbf{u} \cdot \mathbf{v}}.$$

## Hint

Use $\|\mathbf{u} \times \mathbf{v}\| = \|\mathbf{u}\|\|\mathbf{v}\|\sin\theta$ and $\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$.

## Solution

For nonzero $\mathbf{u}$ and $\mathbf{v}$,
$$\frac{\|\mathbf{u} \times \mathbf{v}\|}{\mathbf{u} \cdot \mathbf{v}} = \frac{\|\mathbf{u}\|\|\mathbf{v}\|\sin\theta}{\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta} = \frac{\sin\theta}{\cos\theta} = \tan\theta,$$
where the division by $\cos\theta$ is valid because $\mathbf{u} \cdot \mathbf{v} \neq 0$ means $\cos\theta \neq 0$.
