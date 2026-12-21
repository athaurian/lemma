---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q63.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

29. State a procedure for finding a vector of a specified length $m$ that points in the same direction as a given vector $\mathbf{v}$.

## Hint

First make a unit vector out of $\mathbf{v}$, then scale it.

## Solution

If $\mathbf{v} \ne \mathbf{0}$, normalize it and multiply by $m$:

$$\mathbf{w} = \frac{m}{\lVert\mathbf{v}\rVert}\,\mathbf{v}.$$

Then $\mathbf{w}$ is a positive multiple of $\mathbf{v}$, and $\lVert\mathbf{w}\rVert = m\,\dfrac{\lVert\mathbf{v}\rVert}{\lVert\mathbf{v}\rVert} = m$ (Theorem 3.2.1(c)). For $m > 0$ it points in the same direction as $\mathbf{v}$; if $m < 0$ it points in the opposite direction.
