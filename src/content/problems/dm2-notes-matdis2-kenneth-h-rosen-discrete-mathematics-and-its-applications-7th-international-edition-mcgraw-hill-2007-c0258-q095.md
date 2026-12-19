---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q095"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q095.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

48. Find the Cantor expansions of

a) 2.

b) 7.

c) 19.

d) 87.

e) 1000.

f) 1,000,000.

## Hint

Use the fact that $a_i \le i$ in $a_n n! + \cdots + a_1 1!$, and peel off digits by dividing repeatedly by $2, 3, 4, \ldots$.

## Solution

Writing $(a_n, \ldots, a_1)$ for $a_n n! + \cdots + a_1 1!$:

a) $2 = 1 \cdot 2! + 0 \cdot 1!$, hence $(1, 0)$.

b) $7 = 1 \cdot 3! + 0 \cdot 2! + 1 \cdot 1!$, hence $(1, 0, 1)$.

c) $19 = 3 \cdot 3! + 0 \cdot 2! + 1 \cdot 1!$, hence $(3, 0, 1)$.

d) $87 = 3 \cdot 4! + 2 \cdot 3! + 1 \cdot 2! + 1 \cdot 1!$, hence $(3, 2, 1, 1)$.

e) $1000 = 1 \cdot 6! + 2 \cdot 5! + 1 \cdot 4! + 2 \cdot 3! + 2 \cdot 2! + 0 \cdot 1!$, hence $(1, 2, 1, 2, 2, 0)$.

f) $1{,}000{,}000 = 2 \cdot 9! + 6 \cdot 8! + 6 \cdot 7! + 2 \cdot 6! + 5 \cdot 5! + 1 \cdot 4! + 2 \cdot 3! + 2 \cdot 2! + 0 \cdot 1!$, hence $(2, 6, 6, 2, 5, 1, 2, 2, 0)$.
