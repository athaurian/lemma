---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q213"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

24. Prove that $\lVert\mathbf{u} + \mathbf{v}\rVert = \lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$ if and only if one of the vectors is a scalar multiple of the other.

## Hint

Square both sides and use $\lVert\mathbf{u} + \mathbf{v}\rVert^2 = \lVert\mathbf{u}\rVert^2 + 2\mathbf{u}\cdot\mathbf{v} + \lVert\mathbf{v}\rVert^2$; then recall the Cauchy-Schwarz equality case.

## Solution

Squaring both sides,

$$\lVert\mathbf{u}\rVert^2 + 2\mathbf{u}\cdot\mathbf{v} + \lVert\mathbf{v}\rVert^2 = \lVert\mathbf{u}\rVert^2 + 2\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert + \lVert\mathbf{v}\rVert^2,$$

so the equality is equivalent to $\mathbf{u}\cdot\mathbf{v} = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert$.

If one vector is a scalar multiple of the other, say $\mathbf{u} = k\mathbf{v}$, then $\mathbf{u}\cdot\mathbf{v} = k\lVert\mathbf{v}\rVert^2$ and $\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert = |k|\lVert\mathbf{v}\rVert^2$; these agree exactly when $k \ge 0$ (or $\mathbf{v} = \mathbf{0}$). Conversely, if $\mathbf{u}\cdot\mathbf{v} = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert$, then $\cos\theta = 1$, so the vectors lie on the same ray and each is a nonnegative multiple of the other.

(The printed statement needs this qualification: for $\mathbf{u} = -\mathbf{v}$ the vectors are scalar multiples of each other, yet $\lVert\mathbf{u} + \mathbf{v}\rVert = 0 \ne 2\lVert\mathbf{v}\rVert$. The equality holds exactly when one vector is a nonnegative scalar multiple of the other, including the case where one of them is $\mathbf{0}$.)
