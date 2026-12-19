---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q053"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 6
question_label: "6"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q053.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

6. Convert the binary expansion of each of these integers to an octal expansion.

a) $(1111\,0111)_2$

b) $(1010\,1010\,1010)_2$

c) $(111\,0111\,0111\,0111)_2$

d) $(101\,0101\,0101\,0101)_2$

## Hint

Group the bits in blocks of three starting from the right and translate each block into one octal digit.

## Solution

a) Grouping $11110111$ from the right gives $011$ $110$ $111$, that is, $(367)_8$.

b) $(101\,010\,101\,010)_2 = (5252)_8$.

c) $(111\,011\,101\,110\,111)_2$: from the right on $111011101110111$: 111 011 101 110 111 = 7 3 5 6 7 → $(73567)_8$.

d) $(101\,010\,101\,010\,101)_2 = (52525)_8$.
