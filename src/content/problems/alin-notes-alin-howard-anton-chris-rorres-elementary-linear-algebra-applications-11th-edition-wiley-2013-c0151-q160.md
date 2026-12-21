---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q160.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find the area of the triangle in 3-space that has the given vertices.

15. $P_1(2, 6, -1)$, $P_2(1, 1, 1)$, $P_3(4, 6, 2)$

## Hint

Area $= \tfrac{1}{2}\lVert\overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3}\rVert$.

## Solution

$\overrightarrow{P_1P_2} = (-1, -5, 2)$ and $\overrightarrow{P_1P_3} = (2, 0, 3)$, so

$$\overrightarrow{P_1P_2}\times\overrightarrow{P_1P_3} = (-15, 7, 10)$$

and the area is $\tfrac{1}{2}\sqrt{225 + 49 + 100} = \tfrac{\sqrt{374}}{2}$.
