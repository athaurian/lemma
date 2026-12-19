---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q54
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 54
question_label: Exercise 54
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q56
---

## Problem

Show that the relation $R$ on a set $A$ is reflexive if and only if the complementary relation $\overline{R}$ is irreflexive.

## Hint

For each $a$, exactly one of $(a,a) \in R$ and $(a,a) \in \overline{R}$ holds.

## Solution

For every $a \in A$, $(a,a) \in \overline{R}$ if and only if $(a,a) \notin R$.

If $R$ is reflexive, then $(a,a) \in R$ for all $a$, hence $(a,a) \notin \overline{R}$ for all $a$, so $\overline{R}$ is irreflexive. Conversely, if $\overline{R}$ is irreflexive, then $(a,a) \notin \overline{R}$, hence $(a,a) \in R$, for every $a$, so $R$ is reflexive.