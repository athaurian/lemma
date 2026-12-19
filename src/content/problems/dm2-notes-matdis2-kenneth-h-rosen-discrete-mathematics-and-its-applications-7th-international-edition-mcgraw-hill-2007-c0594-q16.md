---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q16
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 16
question_label: Exercise 16
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q16
---

## Problem

Use quantifiers to express what it means for a relation to be irreflexive.

## Hint

Irreflexive means that no element is related to itself. Negate the quantifier statement that defines reflexive.

## Solution

A relation $R$ on a set $A$ is irreflexive if

$$\forall a \in A,\ \neg((a,a) \in R),$$

equivalently $\forall a\, \forall b\, ((a,b) \in R \to a \ne b)$: every related pair has distinct entries.