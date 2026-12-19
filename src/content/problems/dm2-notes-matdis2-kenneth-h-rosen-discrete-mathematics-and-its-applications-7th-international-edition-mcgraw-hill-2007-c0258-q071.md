---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q071"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 24
question_label: "24"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q071.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

24. Find the sum and product of each of these pairs of numbers. Express your answers as a hexadecimal expansion.

a) $(1AE)_{16}$, $(BBC)_{16}$

b) $(20CBA)_{16}$, $(A01)_{16}$

c) $(ABCDE)_{16}$, $(1111)_{16}$

d) $(E0000E)_{16}$, $(BAAA)_{16}$

## Hint

Work in base 16 with carries: a digit sum of 16 or more produces a carry.

## Solution

a) $(1AE)_{16} + (BBC)_{16} = (D6A)_{16}$ and $(1AE)_{16} \cdot (BBC)_{16} = (13B5C8)_{16}$.

b) $(20CBA)_{16} + (A01)_{16} = (216BB)_{16}$ and $(20CBA)_{16} \cdot (A01)_{16} = (148150BA)_{16}$.

c) $(ABCDE)_{16} + (1111)_{16} = (ACDEF)_{16}$ and $(ABCDE)_{16} \cdot (1111)_{16} = (B74148BE)_{16}$.

d) $(E0000E)_{16} + (BAAA)_{16} = (E0BAB8)_{16}$ and $(E0000E)_{16} \cdot (BAAA)_{16} = (A354CA354C)_{16}$.
