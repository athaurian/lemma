---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q23
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 23
question_label: Exercise 23
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q23
---

## Problem

Use quantifiers to express what it means for a relation to be asymmetric.

## Hint

Negate the reverse pair inside the implication.

## Solution

A relation $R$ on a set $A$ is asymmetric if

$$\forall a\, \forall b\, ((a,b) \in R \to (b,a) \notin R).$$

Equivalently, $\forall a\, \forall b\, ((a,b) \in R \to a \ne b)$ together with the strict version of antisymmetry, but the single implication above already says both: taking $b = a$ forces $(a,a) \notin R$.