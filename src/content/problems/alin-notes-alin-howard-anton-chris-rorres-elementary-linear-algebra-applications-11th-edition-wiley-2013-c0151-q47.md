---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q47"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q47.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

13. Suppose that a vector $\mathbf{a}$ in the $xy$-plane has a length of 9 units and points in a direction that is $120^\circ$ counterclockwise from the positive $x$-axis, and a vector $\mathbf{b}$ in that plane has a length of 5 units and points in the positive $y$-direction. Find $\mathbf{a}\cdot\mathbf{b}$.

## Hint

Use $\mathbf{a}\cdot\mathbf{b} = \lVert\mathbf{a}\rVert\,\lVert\mathbf{b}\rVert\cos\theta$, where $\theta$ is the angle between the vectors.

## Solution

$\mathbf{a} = 9(\cos 120^\circ, \sin 120^\circ)$ points at $120^\circ$ and $\mathbf{b} = (0, 5)$ points at $90^\circ$, so the angle between them is $30^\circ$. Hence

$$\mathbf{a}\cdot\mathbf{b} = (9)(5)\cos 30^\circ = 45\cdot\tfrac{\sqrt{3}}{2} = \tfrac{45\sqrt{3}}{2}.$$
