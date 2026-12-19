---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q88"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 88
question_label: "Supp. #21"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q88.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

21. How many different equivalence relations with exactly three different equivalence classes are there on a set with five elements?

## Hint

Equivalence relations on a set correspond to partitions of the set. Count the partitions of a five-element set into exactly three nonempty blocks, that is, the Stirling number $S(5, 3)$.

## Solution

The equation $x_1 + x_2 + x_3 = 5$ with each $x_i \ge 1$ has the solutions $(3, 1, 1)$ and $(2, 2, 1)$ as unordered block sizes.

For block sizes $3, 1, 1$: choose the 3-element block in $\binom{5}{3} = 10$ ways.

For block sizes $2, 2, 1$: choose the singleton in 5 ways and then split the remaining four elements into two pairs in 3 ways, giving $5 \cdot 3 = 15$ ways.

In total $10 + 15 = 25$ partitions, hence 25 equivalence relations.

## Answer

25
