---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q220"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 220
question_label: "Exercise 58"
points: null
language: "en"
topics:
  - "relations"
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 639 / book p. 618)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Each bead on a bracelet with three beads is either red, white, or blue, as illustrated in the figure shown.

Define the relation $R$ between bracelets as: $(B_1, B_2)$, where $B_1$ and $B_2$ are bracelets, belongs to $R$ if and only if $B_2$ can be obtained from $B_1$ by rotating it or rotating it and then reflecting it.

a) Show that $R$ is an equivalence relation.

b) What are the equivalence classes of $R$?

## Hint

The allowed moves form the symmetry group of a triangle (rotations and reflections), so the axioms follow from the group properties.

## Solution

a) Reflexive: $B_1$ is obtained from itself by the identity rotation. Symmetric: if $B_2$ is obtained from $B_1$ by a rotation or reflection, then $B_1$ is obtained from $B_2$ by the inverse rotation or reflection. Transitive: a rotation or reflection followed by another one is again a rotation or reflection, so if $B_3$ comes from $B_2$ and $B_2$ from $B_1$, then $B_3$ comes from $B_1$.

b) Up to rotation and reflection only the multiset of bead colors matters. The classes are:
all beads equal: RRR, WWW, BBB.
two beads equal and one different: RRW, RRB, WWR, WWB, BBR, BBW.
all different: RWB.
That is $3 + 6 + 1 = 10$ equivalence classes.
