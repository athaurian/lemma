---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q193"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 193
question_label: "Exercise 31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)"
references:
  - kind: problem
    label: "Exercise 30"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q192"
  - kind: problem
    label: "Exercise 12"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q174"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

What are the equivalence classes of the bit strings in Exercise 30 for the equivalence relation from Exercise 12?

a) 010

b) 1011

c) 11111

d) 01010101

## Hint

Under Exercise 12 two strings are related when they have the same length and the same bits from the fourth position on.

## Solution

The class of a string $x$ consists of all strings $y$ with $|y| = |x|$ whose bits from position 4 onward equal those of $x$.

a) 010 has length 3 and no bits after position 3, so its class is the set of all 8 bit strings of length 3.

b) 1011 has length 4 and its bit in position 4 is 1, so its class is the set of all 4-bit strings ending in 1.

c) 11111 has length 5 and its bits after position 3 are 11, so its class is the set of all 5-bit strings ending in 11.

d) 01010101 has length 8 and its bits after position 3 are 10101, so its class is the set of all 8-bit strings ending in 10101.
