---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q157"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q157.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, find the area of the parallelogram with the given vertices.

12. $P_1(3, 2)$, $P_2(5, 4)$, $P_3(9, 4)$, $P_4(7, 2)$

## Hint

Take two edge vectors from $P_1$ and compute the absolute determinant.

## Solution

$\overrightarrow{P_1P_2} = (2, 2)$ and $\overrightarrow{P_1P_4} = (4, 0)$ (the diagonals share the midpoint $(6, 3)$). The area is

$$|\det\begin{bmatrix} 2 & 2 \\ 4 & 0 \end{bmatrix}| = |0 - 8| = 8.$$
