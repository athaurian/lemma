---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q161.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find the area of the triangle in 3-space that has the given vertices.

16. $P(1, -1, 2)$, $Q(0, 3, 4)$, $R(6, 1, 8)$

## Hint

Compute the cross product of two side vectors and take half its norm.

## Solution

$\overrightarrow{PQ} = (-1, 4, 2)$ and $\overrightarrow{PR} = (5, 2, 6)$, so

$$\overrightarrow{PQ}\times\overrightarrow{PR} = (20, 16, -22)$$

and the area is $\tfrac{1}{2}\sqrt{400 + 256 + 484} = \tfrac{1}{2}\sqrt{1140} = \sqrt{285}$.
