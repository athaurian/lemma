---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 30
question_label: "30"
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
references:
  - kind: problem
    label: "Exercise 27"
    id: alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q61
has_diagram: false
---

## Problem

30. Under what conditions will the triangle inequality (Theorem 3.2.5a) be an equality? Explain your answer geometrically.

## Hint

Look at when $\cos\theta = 1$ in the proof of $\lVert\mathbf{u} + \mathbf{v}\rVert \le \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$.

## Solution

Equality $\lVert\mathbf{u} + \mathbf{v}\rVert = \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$ holds exactly when $\mathbf{u}$ and $\mathbf{v}$ are parallel and point in the same direction, that is, when one is a nonnegative scalar multiple of the other (Exercise 27).

Geometrically, $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{u} + \mathbf{v}$ form a triangle whose side lengths are $\lVert\mathbf{u}\rVert$, $\lVert\mathbf{v}\rVert$, and $\lVert\mathbf{u} + \mathbf{v}\rVert$. The two shorter sides can add up to the third only when the triangle degenerates: $\mathbf{u}$ and $\mathbf{v}$ lie on the same ray, so the path through $\mathbf{v}$ is as short as the straight path.
