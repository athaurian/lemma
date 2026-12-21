---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 28
question_label: "28"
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

28. If the sum of three vectors in $\mathbb{R}^3$ is zero, must they lie in the same plane? Explain.

## Hint

If $\mathbf{u} + \mathbf{v} + \mathbf{w} = 0$, solve for one vector in terms of the other two.

## Solution

Yes. If $\mathbf{u} + \mathbf{v} + \mathbf{w} = \mathbf{0}$, then $\mathbf{w} = -\mathbf{u} - \mathbf{v}$, so every vector among the three is a linear combination of $\mathbf{u}$ and $\mathbf{v}$.

If $\mathbf{u}$ and $\mathbf{v}$ are not collinear, they span a plane through the origin, and $\mathbf{w}$ lies in that plane, so all three vectors lie in one plane. If $\mathbf{u}$ and $\mathbf{v}$ are collinear, all three vectors lie on a single line, which is contained in infinitely many planes. In either case the three vectors are coplanar.
