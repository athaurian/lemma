---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 80
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, determine whether the three vectors lie on the same line in $\mathbb{R}^3$.

(a) $\mathbf{v}_1 = (-1, 2, 3)$, $\mathbf{v}_2 = (2, -4, -6)$, $\mathbf{v}_3 = (-3, 6, 0)$

(b) $\mathbf{v}_1 = (2, -1, 4)$, $\mathbf{v}_2 = (4, 2, 3)$, $\mathbf{v}_3 = (2, 7, -6)$

(c) $\mathbf{v}_1 = (4, 6, 8)$, $\mathbf{v}_2 = (2, 3, 4)$, $\mathbf{v}_3 = (-2, -3, -4)$

## Hint

Three vectors lie on one line through the origin exactly when each is a scalar multiple of a single nonzero vector.

## Solution

(a) $\mathbf{v}_2 = -2\mathbf{v}_1$, but $\mathbf{v}_3$ is not a multiple of $\mathbf{v}_1$ (the ratios $3$, $3$, $0$ are not equal). Not on the same line.

(b) The ratios of the components of $\mathbf{v}_1$ and $\mathbf{v}_2$ are $1/2$, $-1/2$, $4/3$, not equal. Not on the same line.

(c) $\mathbf{v}_1 = 2\mathbf{v}_2$ and $\mathbf{v}_3 = -\mathbf{v}_2$, so all three are multiples of $(2, 3, 4)$ and lie on the same line.
