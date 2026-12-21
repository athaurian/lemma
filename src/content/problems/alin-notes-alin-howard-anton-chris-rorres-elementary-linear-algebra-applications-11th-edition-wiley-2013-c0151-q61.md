---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

27. What can you say about two nonzero vectors, $\mathbf{u}$ and $\mathbf{v}$, that satisfy the equation $\lVert\mathbf{u} + \mathbf{v}\rVert = \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$?

## Hint

Square both sides and compare with $\lVert\mathbf{u} + \mathbf{v}\rVert^2 = \lVert\mathbf{u}\rVert^2 + 2\mathbf{u}\cdot\mathbf{v} + \lVert\mathbf{v}\rVert^2$.

## Solution

Squaring gives

$$\lVert\mathbf{u}\rVert^2 + 2\mathbf{u}\cdot\mathbf{v} + \lVert\mathbf{v}\rVert^2 = \lVert\mathbf{u}\rVert^2 + 2\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert + \lVert\mathbf{v}\rVert^2,$$

so $\mathbf{u}\cdot\mathbf{v} = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert$, that is, $\cos\theta = 1$ where $\theta$ is the angle between them. Hence $\theta = 0$: the nonzero vectors $\mathbf{u}$ and $\mathbf{v}$ point in the same direction (one is a positive scalar multiple of the other).
