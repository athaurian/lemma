---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q176
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 176
question_label: Exercise 14
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q14
---
## Problem

Let $R$ be the relation consisting of all pairs $(x, y)$ such that $x$ and $y$ are strings of uppercase and lowercase English letters with the property that for every positive integer $n$, the $n$th characters in $x$ and $y$ are the same letter, either uppercase or lowercase. Show that $R$ is an equivalence relation.

## Hint

Ignore case: two strings are related exactly when they have the same length and spell the same word.

## Solution

Read the condition as: $x$ and $y$ have the same length and for every $n$, the $n$th characters are the same letter when case is ignored.

Reflexive: each character of $x$ is the same letter as itself.

Symmetric: if the $n$th characters of $x$ and $y$ are the same letter, then the $n$th characters of $y$ and $x$ are the same letter.

Transitive: if the $n$th characters of $x$ and $y$ are the same letter and those of $y$ and $z$ are the same letter, then those of $x$ and $z$ are the same letter.

Hence $R$ is an equivalence relation.
