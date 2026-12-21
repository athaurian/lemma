---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q208.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 196 / book p. 182)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-21, find a point-normal equation for the given plane.

19. The plane that is represented by the vector equation $(x, y, z) = (-1, 5, 6) + t_1(0, 1, 3) + t_2(2, 1, 0)$.

## Hint

A normal is the cross product of the two direction vectors.

## Solution

$\mathbf{n} = (0, 1, 3)\times(2, 1, 0) = (1\cdot0 - 3\cdot1,\ 3\cdot2 - 0\cdot0,\ 0\cdot1 - 1\cdot2) = (-3, 6, -2)$.

Point-normal equation: $-3(x + 1) + 6(y - 5) - 2(z - 6) = 0$.
