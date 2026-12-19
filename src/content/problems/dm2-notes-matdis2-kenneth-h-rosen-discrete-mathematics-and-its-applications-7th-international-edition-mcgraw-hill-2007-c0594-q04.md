---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q04
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 4
question_label: Exercise 4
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
- dm1-notes-rosen-discrete-math-8e-c0622-q04
---

## Problem

Determine whether the relation $R$ on the set of all people is reflexive, symmetric, antisymmetric, and/or transitive, where $(a, b) \in R$ if and only if

a) $a$ is taller than $b$.
b) $a$ and $b$ were born on the same day.
c) $a$ has the same first name as $b$.
d) $a$ and $b$ have a common grandparent.

## Hint

Recall that a relation is reflexive when every element is related to itself, symmetric when it is closed under reversing pairs, antisymmetric when no two distinct elements are related in both directions, and transitive when relation chains compose.

## Solution

a) Antisymmetric and transitive only. No one is taller than themselves, so not reflexive. Also, if $a$ is taller than $b$, then $b$ is not taller than $a$, so not symmetric. Height comparison is transitive.

b) Reflexive, symmetric, and transitive (an equivalence relation), but not antisymmetric, since two distinct people born on the same day are related in both directions.

c) Reflexive, symmetric, and transitive, but not antisymmetric, since two distinct people can share a first name.

d) Reflexive (a person shares a grandparent with themselves, assuming the person has a grandparent), symmetric, but not antisymmetric (siblings) and not transitive: two people can each share a grandparent with a third while sharing none with each other.