---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 3
question_label: "Exercise 3"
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

For each of these relations on the set $\{1, 2, 3, 4\}$, decide whether it is reflexive, whether it is symmetric, whether it is antisymmetric, and whether it is transitive.

a) $\{(2,2), (2,3), (2,4), (3,2), (3,3), (3,4)\}$
b) $\{(1,1), (1,2), (2,1), (2,2), (3,3), (4,4)\}$
c) $\{(2,4), (4,2)\}$
d) $\{(1,2), (2,3), (3,4)\}$
e) $\{(1,1), (2,2), (3,3), (4,4)\}$
f) $\{(1,3), (1,4), (2,3), (2,4), (3,1), (3,4)\}$

## Hint

For each relation, test the four definitions: diagonal pairs for reflexive, reversed pairs for symmetric and antisymmetric, and composable chains $(a,b), (b,c)$ for transitive.

## Solution

a) Transitive only. Not reflexive: $(1,1) \notin R$. Not symmetric: $(2,4) \in R$ but $(4,2) \notin R$. Not antisymmetric: $(2,3)$ and $(3,2)$ are both in $R$ with $2 \ne 3$. Transitive: for every composable pair the composite is present, e.g. $(2,3), (3,4) \Rightarrow (2,4)$, $(2,3), (3,2) \Rightarrow (2,2)$, $(3,2), (2,4) \Rightarrow (3,4)$.

b) Reflexive, symmetric, and transitive, but not antisymmetric. Not antisymmetric: $(1,2)$ and $(2,1)$ are both in $R$ with $1 \ne 2$.

c) Symmetric only. Not reflexive: $(1,1) \notin R$. Not antisymmetric: $(2,4)$ and $(4,2)$ with $2 \ne 4$. Not transitive: $(2,4), (4,2) \in R$ but $(2,2) \notin R$.

d) Antisymmetric only. Not reflexive: $(1,1) \notin R$. Not symmetric: $(1,2) \in R$ but $(2,1) \notin R$. Antisymmetric: no reverse pair is present. Not transitive: $(1,2), (2,3) \in R$ but $(1,3) \notin R$.

e) Reflexive, symmetric, antisymmetric, and transitive (the identity relation).

f) None of the four. Not reflexive: $(1,1) \notin R$. Not symmetric: $(1,4) \in R$ but $(4,1) \notin R$. Not antisymmetric: $(1,3)$ and $(3,1)$ with $1 \ne 3$. Not transitive: $(1,3), (3,1) \in R$ but $(1,1) \notin R$.