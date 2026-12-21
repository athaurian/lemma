---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

22. Show that there do not exist scalars $c_1$, $c_2$, and $c_3$ such that $c_1(1, 0, 1, 0) + c_2(1, 0, -2, 1) + c_3(2, 0, 1, 2) = (1, -2, 2, 3)$.

## Hint

One component of the right-hand side cannot be produced: every vector on the left has second component 0.

## Solution

The second component of the left-hand side is $c_1 \cdot 0 + c_2 \cdot 0 + c_3 \cdot 0 = 0$ for all choices of $c_1, c_2, c_3$, but the second component of the right-hand side is $-2$. Hence no such scalars exist.
