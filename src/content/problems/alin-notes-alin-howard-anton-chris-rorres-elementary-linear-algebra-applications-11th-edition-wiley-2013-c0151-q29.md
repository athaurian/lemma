---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

29. Consider the regular hexagon shown in the accompanying figure.

(a) What is the sum of the six radial vectors that run from the center to the vertices?

(b) How is the sum affected if each radial vector is multiplied by $\tfrac{1}{2}$?

(c) What is the sum of the five radial vectors that remain if $\mathbf{a}$ is removed?

(d) Discuss some variations and generalizations of the result in part (c).

## Hint

In a regular hexagon the radial vectors to opposite vertices are negatives of one another: $\mathbf{a} = -\mathbf{d}$, $\mathbf{b} = -\mathbf{e}$, $\mathbf{c} = -\mathbf{f}$.

## Solution

Label the radial vectors to the six vertices $\mathbf{a}, \mathbf{b}, \mathbf{c}, \mathbf{d}, \mathbf{e}, \mathbf{f}$ in order. Because opposite vertices of a regular hexagon are symmetric about the center, $\mathbf{a} = -\mathbf{d}$, $\mathbf{b} = -\mathbf{e}$, and $\mathbf{c} = -\mathbf{f}$.

(a) $\mathbf{a} + \mathbf{b} + \mathbf{c} + \mathbf{d} + \mathbf{e} + \mathbf{f} = (\mathbf{a} + \mathbf{d}) + (\mathbf{b} + \mathbf{e}) + (\mathbf{c} + \mathbf{f}) = \mathbf{0}$.

(b) Each vector is scaled by the same factor $\tfrac{1}{2}$, so the sum is also scaled by $\tfrac{1}{2}$: it remains $\mathbf{0}$.

(c) Removing $\mathbf{a}$ leaves $\mathbf{b} + \mathbf{c} + \mathbf{d} + \mathbf{e} + \mathbf{f} = -\mathbf{a} = \mathbf{d}$: the sum is the radial vector to the vertex opposite $\mathbf{a}$.

(d) More generally, for a regular $2m$-gon the radial vectors cancel in opposite pairs, so the sum is always $\mathbf{0}$, and after removing one vector the sum is its negative. The same holds for any centrally symmetric configuration of vectors.
