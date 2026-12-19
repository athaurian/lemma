---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q194"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 194
question_label: "Exercise 32"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)"
references:
  - kind: problem
    label: "Exercise 30"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q192"
  - kind: problem
    label: "Exercise 13"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q175"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

What are the equivalence classes of the bit strings in Exercise 30 for the equivalence relation from Exercise 13?

a) 010

b) 1011

c) 11111

d) 01010101

## Hint

Under Exercise 13 a class is fixed by the first and the third bit.

## Solution

Write $x_1x_2x_3$ for the first three bits of $x$.

a) 010 has first bit 0 and third bit 0: its class is $\{x : x_1 = 0,\ x_3 = 0\}$.

b) 1011 has first bit 1 and third bit 1: its class is $\{x : x_1 = 1,\ x_3 = 1\}$.

c) 11111 has first bit 1 and third bit 1, so it lies in the same class as 1011.

d) 01010101 has first bit 0 and third bit 0, so it lies in the same class as 010.

The second bit and all later bits are arbitrary, so each class contains strings of every length at least 3.
