---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q061"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 14
question_label: "14"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 276)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Show that the binary expansion of a positive integer can be obtained from its hexadecimal expansion by translating each hexadecimal digit into a block of four binary digits.

## Hint

Use $16 = 2^4$: a hexadecimal digit $h$ times $16^j$ equals $h \cdot 2^{4j}$, and $h < 16$ has a four-bit binary expansion.

## Solution

Let $n = (h_s h_{s-1} \ldots h_0)_{16} = \sum_j h_j 16^j$ with $0 \le h_j \le 15$. Since $16^j = 2^{4j}$ and each $h_j$ has a binary expansion $h_j = \sum_{t=0}^{3} c_{j,t} 2^t$ with four bits $c_{j,t} \in \{0,1\}$,
$$n = \sum_j \sum_{t=0}^{3} c_{j,t} 2^{4j+t}.$$
This is exactly the base-2 expansion whose digits are the four-bit blocks $(c_{j,3} c_{j,2} c_{j,1} c_{j,0})_2$ in place of $h_j$. Leading zeros of the top block are dropped.
