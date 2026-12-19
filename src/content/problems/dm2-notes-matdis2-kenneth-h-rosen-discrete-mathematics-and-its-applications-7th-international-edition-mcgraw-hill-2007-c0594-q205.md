---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q205"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 205
question_label: "Exercise 43"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Which of these collections of subsets are partitions of the set of bit strings of length 8?

a) the set of bit strings that begin with 1, the set of bit strings that begin with 00, and the set of bit strings that begin with 01

b) the set of bit strings that contain the string 00, the set of bit strings that contain the string 01, the set of bit strings that contain the string 10, and the set of bit strings that contain the string 11

c) the set of bit strings that end with 00, the set of bit strings that end with 01, the set of bit strings that end with 10, and the set of bit strings that end with 11

d) the set of bit strings that end with 111, the set of bit strings that end with 011, and the set of bit strings that end with 00

e) the set of bit strings that contain $3k$ ones for some nonnegative integer $k$; the set of bit strings that contain $3k + 1$ ones for some nonnegative integer $k$; and the set of bit strings that contain $3k + 2$ ones for some nonnegative integer $k$

## Hint

For negative answers it is enough to exhibit one string in two sets or in no set.

## Solution

a) Not a partition: the strings beginning with 10 lie in none of the three sets, for example 10000000.

b) Not a partition: the sets overlap. For example 0011 contains both 00 and 11, and 0101 contains both 01 and 10.

c) Partition: every 8-bit string ends in exactly one of 00, 01, 10, 11.

d) Not a partition: 01010101 ends in 01 and lies in none of the sets. Also 00000010 ends in 10 and lies in none of them.

e) Partition: every string has exactly one number of 1s, and every nonnegative integer is uniquely of one of the forms $3k$, $3k + 1$, $3k + 2$.
