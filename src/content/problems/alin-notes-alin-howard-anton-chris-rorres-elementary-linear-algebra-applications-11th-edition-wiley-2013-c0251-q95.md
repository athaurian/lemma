---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q95"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 95
question_label: "4.9 Exercise 29"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q95.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each reflection operator in Table 2 use the standard matrix to compute $T(1, 2, 3)$, and convince yourself that your result makes sense geometrically.

## Hint

Table 2 lists the reflections about the coordinate planes in $\mathbb{R}^3$: about the $xy$-plane flip $z$, about the $xz$-plane flip $y$, about the $yz$-plane flip $x$.

## Solution

- Reflection about the $xy$-plane, $T(x,y,z) = (x,y,-z)$: $T(1,2,3) = (1,2,-3)$.
- Reflection about the $xz$-plane, $T(x,y,z) = (x,-y,z)$: $T(1,2,3) = (1,-2,3)$.
- Reflection about the $yz$-plane, $T(x,y,z) = (-x,y,z)$: $T(1,2,3) = (-1,2,3)$.

Each result is the mirror image of $(1,2,3)$ across the corresponding coordinate plane: only the coordinate perpendicular to the plane changes sign.
