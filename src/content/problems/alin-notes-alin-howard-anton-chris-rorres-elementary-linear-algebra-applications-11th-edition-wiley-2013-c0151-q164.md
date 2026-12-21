---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q164.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, determine whether $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ lie in the same plane when positioned so that their initial points coincide.

19. $\mathbf{u} = (-1, -2, 1)$, $\mathbf{v} = (3, 0, -2)$, $\mathbf{w} = (5, -4, 0)$

## Hint

They are coplanar exactly when the scalar triple product is zero.

## Solution

$$\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = \det\begin{bmatrix} -1 & -2 & 1 \\ 3 & 0 & -2 \\ 5 & -4 & 0 \end{bmatrix} = -1(0 - 8) + 2(0 + 10) + 1(-12 - 0) = 8 + 20 - 12 = 16 \ne 0.$$

The vectors do not lie in the same plane.
