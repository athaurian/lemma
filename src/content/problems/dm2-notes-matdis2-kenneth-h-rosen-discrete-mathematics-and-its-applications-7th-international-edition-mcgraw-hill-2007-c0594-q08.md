---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q08
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 8
question_label: Exercise 8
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
- dm1-notes-rosen-discrete-math-8e-c0622-q08
---

## Problem

Show that the relation $R = \emptyset$ on a nonempty set $S$ is symmetric and transitive, but not reflexive.

## Hint

A universal statement about the elements of the empty relation is vacuously true. Reflexivity fails as soon as $S$ has an element.

## Solution

Symmetric: we must show that $(a,b) \in R$ implies $(b,a) \in R$ for all $a,b \in S$. Since no pair belongs to $R = \emptyset$, the implication is vacuously true.

Transitive: we must show that $(a,b) \in R$ and $(b,c) \in R$ imply $(a,c) \in R$. The hypothesis is never satisfied, so the implication is vacuously true.

Not reflexive: because $S$ is nonempty, choose $a \in S$. Then $(a,a) \notin \emptyset = R$, so $R$ is not reflexive.