---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q156.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, find the area of the parallelogram with the given vertices.

11. $P_1(1, 2)$, $P_2(4, 4)$, $P_3(7, 5)$, $P_4(4, 3)$

## Hint

The vertices form a parallelogram; its area is $|\det(\overrightarrow{P_1P_2}, \overrightarrow{P_1P_4})|$.

## Solution

$\overrightarrow{P_1P_2} = (3, 2)$ and $\overrightarrow{P_1P_4} = (3, 1)$ (the diagonals $P_1P_3$ and $P_2P_4$ share the midpoint $(4, 3.5)$, so the four points do form a parallelogram). The area is

$$|\det\begin{bmatrix} 3 & 2 \\ 3 & 1 \end{bmatrix}| = |3 - 6| = 3.$$
