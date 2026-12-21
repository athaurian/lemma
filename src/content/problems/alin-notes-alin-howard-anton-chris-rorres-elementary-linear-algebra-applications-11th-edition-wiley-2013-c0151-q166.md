---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q166"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q166.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-24, compute the scalar triple product $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})$.

21. $\mathbf{u} = (-2, 0, 6)$, $\mathbf{v} = (1, -3, 1)$, $\mathbf{w} = (-5, -1, 1)$

## Hint

It is the determinant of the matrix with rows $\mathbf{u}$, $\mathbf{v}$, $\mathbf{w}$.

## Solution

$$\det\begin{bmatrix} -2 & 0 & 6 \\ 1 & -3 & 1 \\ -5 & -1 & 1 \end{bmatrix} = -2(-3 + 1) + 6(-1 - 15) = 4 - 96 = -92.$$
