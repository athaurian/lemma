---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q138.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome crop of the source page because the printed cube diagram defines the vector directions."
---

## Problem

24. The accompanying figure shows a cube.

a. Find the angle between the vectors $\mathbf{d}$ and $\mathbf{u}$ to the nearest degree.

b. Make a conjecture about the angle between the vectors $\mathbf{d}$ and $\mathbf{v}$, and confirm your conjecture by computing the angle.

![A cube with edges along the coordinate axes. d runs from a vertex to the opposite vertex as the space diagonal, u runs along a diagonal of the bottom face, and v runs along a diagonal of the right face.](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0151-q138-fig1-fallback.png)

## Hint

Place a vertex at the origin with edges of length $k$ along the coordinate axes, and read the endpoints of each arrow from the figure.

## Solution

Take the cube to have edge length $k$ with one vertex at the origin and edges along the coordinate axes. From the figure, $\mathbf{d}$ is the space diagonal, $\mathbf{u}$ is a diagonal of the bottom face, and $\mathbf{v}$ is a diagonal of the right face, so we may take

$$\mathbf{d} = (k, k, k), \qquad \mathbf{u} = (k, k, 0), \qquad \mathbf{v} = (-k, 0, k).$$

a. $\cos\theta = \frac{\mathbf{d}\cdot\mathbf{u}}{\|\mathbf{d}\|\|\mathbf{u}\|} = \frac{2k^2}{\sqrt{3}k \cdot \sqrt{2}k} = \frac{2}{\sqrt{6}} = \sqrt{\frac{2}{3}}$, so $\theta = \arccos\sqrt{\frac{2}{3}} \approx 35.26^\circ \approx 35^\circ$.

b. Conjecture: $\mathbf{d}$ and $\mathbf{v}$ are perpendicular. Indeed $\mathbf{d}\cdot\mathbf{v} = -k^2 + 0 + k^2 = 0$, so the angle is exactly $90^\circ$.
