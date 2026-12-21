---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q205.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R^{3}$ have the Euclidean inner product. The subspace of $R^{3}$ spanned by the vectors $\mathbf{u}_{1} = (1, 1, 1)$ and $\mathbf{u}_{2} = (2, 0, 1)$ is a plane passing through the origin. Express $\mathbf{w} = (1, 2, 3)$ in the form $\mathbf{w} = \mathbf{w}_{1} + \mathbf{w}_{2}$, where $\mathbf{w}_{1}$ lies in the plane and $\mathbf{w}_{2}$ is perpendicular to the plane.

## Hint

First orthogonalize the spanning set with Gram-Schmidt, then project $\mathbf{w}$ onto the plane with Theorem 6.3.4(a). The remainder $\mathbf{w}_{2} = \mathbf{w} - \mathbf{w}_{1}$ is the normal component.

## Solution

Orthogonalize the spanning set. With $\mathbf{v}_{1} = \mathbf{u}_{1} = (1, 1, 1)$ and $\|\mathbf{v}_{1}\|^{2} = 3$,
$$\mathbf{v}_{2} = \mathbf{u}_{2} - \frac{\mathbf{u}_{2} \cdot \mathbf{v}_{1}}{3}\mathbf{v}_{1} = (2, 0, 1) - (1, 1, 1) = (1, -1, 0),$$
with $\|\mathbf{v}_{2}\|^{2} = 2$. The projection of $\mathbf{w}$ onto the plane is
$$\mathbf{w}_{1} = \frac{\mathbf{w} \cdot \mathbf{v}_{1}}{3}\mathbf{v}_{1} + \frac{\mathbf{w} \cdot \mathbf{v}_{2}}{2}\mathbf{v}_{2} = \frac{6}{3}(1, 1, 1) + \frac{-1}{2}(1, -1, 0) = \left(\frac{3}{2}, \frac{5}{2}, 2\right).$$
Then
$$\mathbf{w}_{2} = \mathbf{w} - \mathbf{w}_{1} = \left(-\frac{1}{2}, -\frac{1}{2}, 1\right).$$
Check: $\mathbf{w}_{2} \cdot (1, 1, 1) = 0$ and $\mathbf{w}_{2} \cdot (2, 0, 1) = 0$, so $\mathbf{w}_{2}$ is perpendicular to the plane.
