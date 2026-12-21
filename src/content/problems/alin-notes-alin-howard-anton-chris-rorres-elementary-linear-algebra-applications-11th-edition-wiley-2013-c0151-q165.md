---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q165.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, determine whether $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ lie in the same plane when positioned so that their initial points coincide.

20. $\mathbf{u} = (5, -2, 1)$, $\mathbf{v} = (4, -1, 1)$, $\mathbf{w} = (1, -1, 0)$

## Hint

Compute the determinant with rows $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$.

## Solution

$$\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = \det\begin{bmatrix} 5 & -2 & 1 \\ 4 & -1 & 1 \\ 1 & -1 & 0 \end{bmatrix} = 5(0 + 1) + 2(0 - 1) + 1(-4 + 1) = 5 - 2 - 3 = 0.$$

The vectors lie in the same plane.
