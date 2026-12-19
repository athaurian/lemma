---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 7
question_label: "Exercise 7"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Determine whether the relation $R$ on the set of all integers is reflexive, symmetric, antisymmetric, and/or transitive, where $(x, y) \in R$ if and only if

a) $x \ne y$.
b) $xy \ge 1$.
c) $x = y + 1$ or $x = y - 1$.
d) $x \equiv y \pmod 7$.
e) $x$ is a multiple of $y$.
f) $x$ and $y$ are both negative or both nonnegative.
g) $x = y^2$.
h) $x \ge y^2$.

## Hint

Work property by property. For transitivity, examine the sign cases and try small integers before believing a proof.

## Solution

a) Symmetric only. Not reflexive: $(0,0) \notin R$. Not antisymmetric: $(1,2)$ and $(2,1)$. Not transitive: $(1,2), (2,1) \in R$ but $(1,1) \notin R$.

b) Symmetric and transitive. Not reflexive: $(0,0) \notin R$. Not antisymmetric: $(1,2), (2,1)$. Transitive: $xy \ge 1$ forces $x$ and $y$ to be nonzero and of the same sign. Then $yz \ge 1$ forces $z$ of that sign too, so $xz \ge 1$.

c) Symmetric only. Not reflexive: $(0,0) \notin R$. Not antisymmetric: $(1,2), (2,1)$. Not transitive: $(1,2), (2,3) \in R$ but $(1,3) \notin R$.

d) Reflexive, symmetric, and transitive (congruence modulo 7 is an equivalence relation), but not antisymmetric: $(0,7)$ and $(7,0)$.

e) Reflexive and transitive, but not symmetric: $(2,4) \in R$ but $(4,2) \notin R$. Not antisymmetric: $(2,-2)$ and $(-2,2)$.

f) Reflexive, symmetric, and transitive (an equivalence relation), but not antisymmetric: $(1,2)$ and $(2,1)$.

g) Antisymmetric only. Not reflexive: $(2,2) \notin R$. Not symmetric: $(4,2) \in R$ but $(2,4) \notin R$. Antisymmetric: $x = y^2$ and $y = x^2$ force $x = x^4$, so $x = 0$ or $x = 1$, and in both cases $x = y$. Not transitive: $(16,4) \in R$ and $(4,2) \in R$, but $(16,2) \notin R$.

h) Antisymmetric and transitive. Not reflexive: $(2,2) \notin R$. Not symmetric: $(1,0) \in R$ but $(0,1) \notin R$. Antisymmetric: if $x \ge y^2$ and $y \ge x^2$, then $x \ge y^2 \ge x^4 \ge 0$, so $x \in \{0,1\}$ and similarly $y \in \{0,1\}$, with only $x = y$ possible. Transitive: $x \ge y^2$ and $y \ge z^2$ give $y \ge z^2 \ge 0$, so $x \ge y^2 \ge z^4 \ge z^2$.