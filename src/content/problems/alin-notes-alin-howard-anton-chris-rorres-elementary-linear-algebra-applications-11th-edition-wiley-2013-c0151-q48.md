---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

14. Suppose that a vector $\mathbf{a}$ in the $xy$-plane points in a direction that is $47^\circ$ counterclockwise from the positive $x$-axis, and a vector $\mathbf{b}$ in that plane points in a direction that is $43^\circ$ clockwise from the positive $x$-axis. What can you say about the value of $\mathbf{a}\cdot\mathbf{b}$?

## Hint

Compute the angle between the two directions.

## Solution

The directions are $47^\circ$ and $-43^\circ$, so the angle between the vectors is $47^\circ + 43^\circ = 90^\circ$. Hence

$$\mathbf{a}\cdot\mathbf{b} = \lVert\mathbf{a}\rVert\,\lVert\mathbf{b}\rVert\cos 90^\circ = 0,$$

so the vectors are orthogonal (the value is exactly zero).
