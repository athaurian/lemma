---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q35"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q35.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, find the norm of $\mathbf{v}$, and a unit vector that is oppositely directed to $\mathbf{v}$.

1. (a) $\mathbf{v} = (2, 2, 2)$

(b) $\mathbf{v} = (1, 0, 2, 1, 3)$

## Hint

The unit vector in the direction of $\mathbf{v}$ is $\mathbf{v}/\lVert\mathbf{v}\rVert$; changing its sign gives the unit vector in the opposite direction.

## Solution

(a) $\lVert\mathbf{v}\rVert = \sqrt{4 + 4 + 4} = 2\sqrt{3}$, so the oppositely directed unit vector is $-\dfrac{\mathbf{v}}{\lVert\mathbf{v}\rVert} = \left(-\tfrac{1}{\sqrt{3}}, -\tfrac{1}{\sqrt{3}}, -\tfrac{1}{\sqrt{3}}\right)$.

(b) $\lVert\mathbf{v}\rVert = \sqrt{1 + 0 + 4 + 1 + 9} = \sqrt{15}$, so the oppositely directed unit vector is $\dfrac{(-1, 0, -2, -1, -3)}{\sqrt{15}}$.
