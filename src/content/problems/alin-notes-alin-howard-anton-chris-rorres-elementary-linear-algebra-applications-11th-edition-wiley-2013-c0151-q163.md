---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q163.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-18, find the volume of the parallelepiped with sides $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$.

18. $\mathbf{u} = (3, 1, 2)$, $\mathbf{v} = (4, 5, 1)$, $\mathbf{w} = (1, 2, 4)$

## Hint

Take the absolute value of the $3\times3$ determinant.

## Solution

$$\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = \det\begin{bmatrix} 3 & 1 & 2 \\ 4 & 5 & 1 \\ 1 & 2 & 4 \end{bmatrix} = 3(20 - 2) - 1(16 - 1) + 2(8 - 5) = 54 - 15 + 6 = 45,$$

so the volume is $45$.
