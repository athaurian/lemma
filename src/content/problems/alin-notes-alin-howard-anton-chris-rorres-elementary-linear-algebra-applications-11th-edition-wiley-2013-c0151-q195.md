---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

6. Let $A$, $B$, $C$, and $D$ be four distinct noncollinear points in 3-space. If $\overrightarrow{AB}\times\overrightarrow{CD} \ne \mathbf{0}$ and $\overrightarrow{AC}\cdot(\overrightarrow{AB}\times\overrightarrow{CD}) = 0$, explain why the line through $A$ and $B$ must intersect the line through $C$ and $D$.

## Hint

The first condition says the two directions are not parallel; the second says the four points are coplanar.

## Solution

$\overrightarrow{AB}\times\overrightarrow{CD} \ne \mathbf{0}$ means $\overrightarrow{AB}$ and $\overrightarrow{CD}$ are not parallel, so the lines $AB$ and $CD$ have different directions.

$\overrightarrow{AC}\cdot(\overrightarrow{AB}\times\overrightarrow{CD}) = 0$ means that $\overrightarrow{AC}$ lies in the plane spanned by $\overrightarrow{AB}$ and $\overrightarrow{CD}$ (the scalar triple product is the volume of the parallelepiped, which vanishes exactly when the three vectors are coplanar). Hence $A$, $B$, $C$, $D$ all lie in one plane.

Two nonparallel lines in a common plane must intersect. (They are not the same line because their directions differ.)
