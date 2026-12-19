---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q24
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 24
question_label: Exercise 24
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
- dm1-notes-rosen-discrete-math-8e-c0622-q24
---

## Problem

Give an example of an asymmetric relation on the set of all people.

## Hint

Pick a relationship that can hold in only one direction and never between a person and themselves.

## Solution

$R = \{(a,b) \mid a \text{ is the parent of } b\}$.

If $a$ is the parent of $b$, then $b$ is not the parent of $a$, and nobody is their own parent. So $(a,b) \in R$ implies $(b,a) \notin R$, which is exactly asymmetry. ("Is taller than" works as well.)