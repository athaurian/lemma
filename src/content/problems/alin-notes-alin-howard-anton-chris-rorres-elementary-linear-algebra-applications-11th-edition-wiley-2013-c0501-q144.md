---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q144.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equations of the planes in 3-space that pass through the following points:

(a) $(1, 1, -3)$, $(1, -1, 1)$, $(0, -1, 2)$

(b) $(2, 3, 1)$, $(2, -1, -1)$, $(1, 2, 1)$

## Hint

Use Equation (11): the determinant with rows $(x, y, z, 1)$ and the three given points equals zero.

## Solution

(a)
\[\begin{vmatrix} x & y & z & 1 \\ 1 & 1 & -3 & 1 \\ 1 & -1 & 1 & 1 \\ 0 & -1 & 2 & 1 \end{vmatrix} = -2x - 4y - 2z = 0,\]
so the plane is $x + 2y + z = 0$. It passes through the origin.

(b)
\[\begin{vmatrix} x & y & z & 1 \\ 2 & 3 & 1 & 1 \\ 2 & -1 & -1 & 1 \\ 1 & 2 & 1 & 1 \end{vmatrix} = -2x + 2y - 4z + 2 = 0,\]
so the plane is $x - y + 2z - 1 = 0$.
