---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

4. $T : \mathbb{R}^3 \to \mathbb{R}^3$, where $\mathbf{v}_0$ is a fixed vector in $\mathbb{R}^3$ and
$$T(\mathbf{u}) = \mathbf{u} \times \mathbf{v}_0.$$

## Hint

The cross product is linear in its first factor. A cross product $\mathbf{u} \times \mathbf{v}_0$ vanishes exactly when $\mathbf{u}$ is parallel to $\mathbf{v}_0$.

## Solution

$T$ is linear, because the cross product is bilinear:
$$T(\mathbf{u} + \mathbf{w}) = (\mathbf{u} + \mathbf{w}) \times \mathbf{v}_0 = \mathbf{u} \times \mathbf{v}_0 + \mathbf{w} \times \mathbf{v}_0 = T(\mathbf{u}) + T(\mathbf{w}),$$
$$T(c\mathbf{u}) = (c\mathbf{u}) \times \mathbf{v}_0 = c(\mathbf{u} \times \mathbf{v}_0) = cT(\mathbf{u}).$$

For the kernel, $\mathbf{u} \times \mathbf{v}_0 = \mathbf{0}$ exactly when $\mathbf{u}$ and $\mathbf{v}_0$ are parallel. If $\mathbf{v}_0 \ne \mathbf{0}$, then
$$\ker(T) = \operatorname{span}\{\mathbf{v}_0\},$$
a line through the origin, of dimension $1$. If $\mathbf{v}_0 = \mathbf{0}$, then $T(\mathbf{u}) = \mathbf{0}$ for every $\mathbf{u}$ and $\ker(T) = \mathbb{R}^3$.
