---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 6
question_label: "Exercise 6"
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

Determine whether the relation $R$ on the set of all real numbers is reflexive, symmetric, antisymmetric, and/or transitive, where $(x, y) \in R$ if and only if

a) $x + y = 0$.
b) $x = \pm y$.
c) $x - y$ is a rational number.
d) $x = 2y$.
e) $xy \ge 0$.
f) $xy = 0$.
g) $x = 1$.
h) $x = 1$ or $y = 1$.

## Hint

For each property, either prove it from the defining equation or exhibit concrete real numbers that violate it.

## Solution

a) Symmetric only. Not reflexive: $(1,1) \notin R$. Not antisymmetric: $(1,-1)$ and $(-1,1) \in R$. Not transitive: $(1,-1), (-1,1) \in R$ but $(1,1) \notin R$.

b) Reflexive, symmetric, and transitive (so an equivalence relation), but not antisymmetric: $(1,-1)$ and $(-1,1) \in R$.

c) Reflexive, symmetric, and transitive (an equivalence relation), but not antisymmetric: $(1,2)$ and $(2,1)$ are both in $R$.

d) Antisymmetric only. Not reflexive: $(1,1) \notin R$. Not symmetric: $(2,1) \in R$ but $(1,2) \notin R$. Antisymmetric: $x = 2y$ and $y = 2x$ give $x = 4x$, so $x = y = 0$. Not transitive: $(2,1), (1,\tfrac12) \in R$ but $(2,\tfrac12) \notin R$ ($2 \ne 2 \cdot \tfrac12$).

e) Reflexive and symmetric. Not antisymmetric: $(1,2)$ and $(2,1)$. Not transitive: $(1,0), (0,-1) \in R$ but $(1,-1) \notin R$.

f) Symmetric only. Not reflexive: $(1,1) \notin R$. Not antisymmetric: $(0,1), (1,0)$. Not transitive: $(1,0), (0,2) \in R$ but $(1,2) \notin R$.

g) Antisymmetric and transitive. Not reflexive: $(0,0) \notin R$. Not symmetric: $(1,0) \in R$ but $(0,1) \notin R$. Antisymmetric: if $(x,y)$ and $(y,x)$ are in $R$, then $x = 1$ and $y = 1$. Transitive: $(1,y)$ and $(y,z)$ in $R$ force $y = 1$, hence $(1,z) \in R$.

h) Symmetric only. Not reflexive: $(2,2) \notin R$. Not antisymmetric: $(1,2), (2,1)$. Not transitive: $(2,1), (1,3) \in R$ but $(2,3) \notin R$.