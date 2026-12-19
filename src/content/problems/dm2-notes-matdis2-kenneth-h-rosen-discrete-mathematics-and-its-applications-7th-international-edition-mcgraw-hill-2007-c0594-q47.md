---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q47
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 47
question_label: Exercise 47
points: null
language: en
topics:
- relations
difficulty: 3
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 604 / book p. 583)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q49
---

## Problem

How many relations are there on a set with $n$ elements that are

a) symmetric?
b) antisymmetric?
c) asymmetric?
d) irreflexive?
e) reflexive and symmetric?
f) neither reflexive nor irreflexive?

## Hint

A relation on an $n$-element set is a choice of status for each of the $n^2$ matrix positions. The diagonal has $n$ positions, and the $\binom{n}{2}$ pairs above the diagonal are tied to the pairs below it by symmetry.

## Solution

a) Symmetric: the entries on and above the diagonal determine the rest: $n(n+1)/2$ free bits, so $2^{n(n+1)/2}$.

b) Antisymmetric: each off-diagonal pair has 3 allowed states (neither, one direction, the other direction), the diagonal has 2 each: $2^n \cdot 3^{n(n-1)/2}$.

c) Asymmetric: no diagonal entries, 3 states per off-diagonal pair: $3^{n(n-1)/2}$.

d) Irreflexive: diagonal empty, off-diagonal arbitrary: $2^{n(n-1)}$.

e) Reflexive and symmetric: diagonal filled, upper triangle arbitrary: $2^{n(n-1)/2}$.

f) Neither reflexive nor irreflexive: the diagonal is neither all present nor all absent ($2^n - 2$ choices), off-diagonal arbitrary: $(2^n - 2)\,2^{n(n-1)}$.