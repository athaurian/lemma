---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q077"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q077.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. It can be shown that every integer can be uniquely represented in the form
$$e_k 3^k + e_{k-1} 3^{k-1} + \cdots + e_1 3 + e_0,$$
where $e_j = -1$, 0, or 1 for $j = 0, 1, 2, \ldots, k$. Expansions of this type are called balanced ternary expansions. Find the balanced ternary expansions of

a) 5.

b) 13.

c) 37.

d) 79.

## Hint

Divide repeatedly by 3. When the remainder is 2, use the digit $-1$ and round the quotient up instead of down.

## Solution

a) $5 = 1 \cdot 9 + (-1) \cdot 3 + (-1) \cdot 1 = (1, \bar{1}, \bar{1})$.

b) $13 = 1 \cdot 9 + 1 \cdot 3 + 1 \cdot 1 = (1, 1, 1)$.

c) $37 = 1 \cdot 27 + 1 \cdot 9 + 0 \cdot 3 + 1 \cdot 1 = (1, 1, 0, 1)$.

d) $79 = 1 \cdot 81 + 0 \cdot 27 + 0 \cdot 9 + (-1) \cdot 3 + 1 \cdot 1 = (1, 0, 0, \bar{1}, 1)$.

Here $\bar{1}$ denotes the digit $-1$.
