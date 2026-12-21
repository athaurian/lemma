---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q58.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

24. The accompanying figure shows a cube.

(a) Find the angle between the vectors $\mathbf{d}$ and $\mathbf{u}$ to the nearest degree.

(b) Make a conjecture about the angle between the vectors $\mathbf{d}$ and $\mathbf{v}$, and confirm your conjecture by computing the angle.

The figure shows a cube with $\mathbf{d}$ a diagonal of the cube and $\mathbf{u}$, $\mathbf{v}$ edges of the cube.

## Hint

Place the cube at the origin with edges of length $k$ along the coordinate axes; then $\mathbf{d} = (k, k, k)$ and each edge is one of $k\mathbf{i}$, $k\mathbf{j}$, $k\mathbf{k}$.

## Solution

Take the cube to have edge length $k$ with one vertex at the origin and edges along the coordinate axes. Then the diagonal is $\mathbf{d} = (k, k, k)$ and an edge is $\mathbf{u} = (k, 0, 0)$ (the others are treated identically).

(a) $\cos\theta = \dfrac{\mathbf{d}\cdot\mathbf{u}}{\lVert\mathbf{d}\rVert\,\lVert\mathbf{u}\rVert} = \dfrac{k^2}{k\sqrt{3}\cdot k} = \dfrac{1}{\sqrt{3}}$, so $\theta = \arccos\left(\tfrac{1}{\sqrt{3}}\right) \approx 54.74^\circ \approx 55^\circ$.

(b) Conjecture: the angle between $\mathbf{d}$ and $\mathbf{v}$ is the same, $55^\circ$, because all edges of a cube are symmetric with respect to the diagonal. Indeed, with $\mathbf{v} = (0, k, 0)$ or $(0, 0, k)$ the computation is identical: $\cos\theta = 1/\sqrt{3}$.
