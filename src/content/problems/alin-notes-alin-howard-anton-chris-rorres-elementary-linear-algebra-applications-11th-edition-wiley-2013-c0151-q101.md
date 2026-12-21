---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q101.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

29. Find a unit vector that is orthogonal to both $\mathbf{u} = (1, 0, 1)$ and $\mathbf{v} = (0, 1, 1)$.

## Hint

In $\mathbb{R}^3$ the cross product $\mathbf{u}\times\mathbf{v}$ is orthogonal to both, then normalize it.

## Solution

$\mathbf{u}\times\mathbf{v} = (0\cdot1 - 1\cdot1,\, 1\cdot0 - 1\cdot1,\, 1\cdot1 - 0\cdot0) = (-1, -1, 1)$, which has norm $\sqrt{3}$. So the two unit vectors are

$$\pm\frac{(-1, -1, 1)}{\sqrt{3}}.$$
