---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q48
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 48
question_label: Exercise 48
points: null
language: en
topics:
- relations
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q48-q48.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q50
---

## Problem

How many transitive relations are there on a set with $n$ elements if

a) $n = 1$?
b) $n = 2$?
c) $n = 3$?

## Hint

Count the transitive subsets of $A \times A$ by exhaustive enumeration: for $n = 2$ there are 16 candidate relations, for $n = 3$ there are 512.

## Solution

a) $n = 1$: $A \times A$ has one pair $(a,a)$, so there are two relations, $\emptyset$ and $\{(a,a)\}$, both transitive: $2$.

b) $n = 2$: of the 16 relations, exactly 13 are transitive (see Exercise 44f).

c) $n = 3$: of the $2^9 = 512$ relations, exactly 171 are transitive.

(A relation $R$ is transitive when $(a,b), (b,c) \in R$ implies $(a,c) \in R$ for all $a, b, c$, and the counts follow by checking all subsets.)