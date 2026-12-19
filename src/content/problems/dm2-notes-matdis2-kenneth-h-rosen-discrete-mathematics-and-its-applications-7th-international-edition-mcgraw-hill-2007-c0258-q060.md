---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q060"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 13
question_label: "13"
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

13. Show that the hexadecimal expansion of a positive integer can be obtained from its binary expansion by grouping together blocks of four binary digits, adding initial zeros if necessary, and translating each block of four binary digits into a single hexadecimal digit.

## Hint

Write the binary expansion as a sum of powers $2^i$ and collect the terms whose exponents share the same quotient on division by 4.

## Solution

Let $n = (b_k b_{k-1} \ldots b_0)_2 = \sum_{i=0}^{k} b_i 2^i$ with $b_i \in \{0, 1\}$. Pad with leading zeros so that $k + 1$ is a multiple of 4, then write each index as $i = 4j + t$ with $0 \le t \le 3$:
$$n = \sum_{j} \left( \sum_{t=0}^{3} b_{4j+t} 2^t \right) 16^j.$$
The inner sum $B_j = b_{4j+3}2^3 + b_{4j+2}2^2 + b_{4j+1}2 + b_{4j}$ is an integer with $0 \le B_j \le 15$, hence a single hexadecimal digit. This expresses $n$ in base 16, which is by definition its hexadecimal expansion. Leading zeros in a block, and empty leading blocks, change nothing because they contribute 0.
