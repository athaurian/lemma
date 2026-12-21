---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es101"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q146.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 546 / book p. 532)"
rubric_files: []
has_diagram: false
---

## Problem

Find the equations of the spheres in 3-space that pass through the following points:

(a) $(1, 2, 3)$, $(-1, 2, 1)$, $(1, 0, 1)$, $(1, 2, -1)$

(b) $(0, 1, -2)$, $(1, 3, 1)$, $(2, -1, 0)$, $(3, 1, -1)$

## Hint

Use Equation (12), or solve $x^2 + y^2 + z^2 + Dx + Ey + Fz + G = 0$ for the four points.

## Solution

(a) Substituting the four points gives $D = -2$, $E = -4$, $F = -2$, $G = 2$:
\[x^2 + y^2 + z^2 - 2x - 4y - 2z + 2 = 0,\]
that is $(x-1)^2 + (y-2)^2 + (z-1)^2 = 4$, the sphere with center $(1,2,1)$ and radius $2$.

(b) Here $D = -2$, $E = -2$, $F = 0$, $G = -3$:
\[x^2 + y^2 + z^2 - 2x - 2y - 3 = 0,\]
that is $(x-1)^2 + (y-1)^2 + z^2 = 5$, the sphere with center $(1,1,0)$ and radius $\sqrt{5}$.
