---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q10
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 10
question_label: Exercise 10
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q10
---

## Problem

Give an example of a relation on a set that is

a) both symmetric and antisymmetric.
b) neither symmetric nor antisymmetric.

## Hint

Symmetric and antisymmetric can coexist: antisymmetry forbids two-way pairs between distinct elements, and symmetry only doubles pairs that are already present. To be neither, include a pair whose reverse is missing and another pair whose reverse is present.

## Solution

Take $A = \{1, 2, 3\}$.

a) $R = \{(1,1)\}$ is both symmetric and antisymmetric. More generally, any subset of the diagonal relation has both properties (as does $R = \emptyset$). Check: the only pairs are of the form $(a,a)$, so symmetry holds trivially and antisymmetry holds because $(a,b)$ and $(b,a)$ in $R$ force $a = b$.

b) $R = \{(1,2), (2,1), (1,3)\}$. It is not symmetric because $(1,3) \in R$ but $(3,1) \notin R$. It is not antisymmetric because $(1,2)$ and $(2,1)$ are both in $R$ with $1 \ne 2$.