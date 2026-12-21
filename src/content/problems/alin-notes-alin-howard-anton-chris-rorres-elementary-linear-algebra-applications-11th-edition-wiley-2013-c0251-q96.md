---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q96"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.9 (Basic Matrix Transformations in R2 and R3)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 96
question_label: "4.9 Exercise 30"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q96.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 283 / book p. 269)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For each orthogonal projection operator in Table 4 use the standard matrix to compute $T(1, 2, 3)$, and convince yourself that your result makes sense geometrically.

## Hint

Table 4 lists the orthogonal projections onto the coordinate planes in $\mathbb{R}^3$: onto the $xy$-plane keep $x, y$ and zero $z$, and similarly for the other planes.

## Solution

- Projection onto the $xy$-plane, $T(x,y,z) = (x,y,0)$: $T(1,2,3) = (1,2,0)$.
- Projection onto the $xz$-plane, $T(x,y,z) = (x,0,z)$: $T(1,2,3) = (1,0,3)$.
- Projection onto the $yz$-plane, $T(x,y,z) = (0,y,z)$: $T(1,2,3) = (0,2,3)$.

Each result is the foot of the perpendicular from $(1,2,3)$ to the plane: the coordinate perpendicular to the plane is dropped.
