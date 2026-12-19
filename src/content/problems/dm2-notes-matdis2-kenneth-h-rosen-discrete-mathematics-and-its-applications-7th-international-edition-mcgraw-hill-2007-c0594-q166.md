---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q166
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 166
question_label: Exercise 4
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 636 / book p. 615)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0661-q04
---
## Problem

Define three equivalence relations on the set of students in your discrete mathematics class different from the relations discussed in the text. Determine the equivalence classes for each of these equivalence relations.

## Hint

Any relation of the form "same value of an attribute" is an equivalence relation, since it is equality of a computed value.

## Solution

Let $S$ be the set of students in the class. Three examples:

1. $a\,R_1\,b$ iff $a$ and $b$ have the same major. This is reflexive, symmetric, and transitive because it is equality of the major field. The classes are the sets of students sharing a major, one class per major represented in the class.

2. $a\,R_2\,b$ iff $a$ and $b$ have the same birthday month. The classes are the sets of students born in each month, one class per month that occurs.

3. $a\,R_3\,b$ iff $a$ and $b$ take the same number of courses this term. The classes are the sets of students enrolled in $k$ courses, for each value of $k$ that occurs.

In each case every student has exactly one value of the attribute, which gives reflexivity, and the class of a student is exactly the set of students sharing that value, which gives symmetry and transitivity and partitions $S$.
