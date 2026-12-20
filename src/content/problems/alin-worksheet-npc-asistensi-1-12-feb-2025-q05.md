---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q05"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 5
question_label: "Slide 8"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "$R_i \\leftrightarrow R_j$"
  - key: "b"
    text: "$R_i \\leftarrow 2R_j$"
  - key: "c"
    text: "$R_i \\leftarrow R_i + 1.33R_j$"
  - key: "d"
    text: "$R_i \\leftarrow \\frac{2}{3}R_i$"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Dalam Operasi Baris Elementer (OBE), yang tidak diperbolehkan adalah..

a. $R_i \leftrightarrow R_j$

b. $R_i \leftarrow 2R_j$

c. $R_i \leftarrow R_i + 1.33R_j$

d. $R_i \leftarrow \frac{2}{3}R_i$

## Hint

There are exactly three elementary row operations. One swaps rows, one multiplies a row by a nonzero constant, and one adds a multiple of a row to another row. Which option fits none of them?

## Solution

The answer is **b**, $R_i \leftarrow 2R_j$.

The three elementary row operations are:

1. $R_i \leftrightarrow R_j$: swap two rows (option a).
2. $R_i \leftarrow cR_i$ with $c \neq 0$: multiply a row by a nonzero constant (option d, $c = \frac{2}{3}$).
3. $R_i \leftarrow R_i + cR_j$ with $i \neq j$: add a multiple of another row to row $i$ (option c, $c = 1.33$).

Option b replaces row $i$ by twice row $j$. It discards row $i$ instead of modifying it by that allowed operation, so it is not elementary. (It is a composition of scaling $R_j$ and copying it over $R_i$, neither of which is allowed as stated.)
