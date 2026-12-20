---
id: "alin-worksheet-npc-asistensi-1-alin-q05"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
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
    text: '$R_i \leftrightarrow R_j$'
  - key: "b"
    text: '$R_i \leftarrow 2R_j$'
  - key: "c"
    text: '$R_i \leftarrow R_i + 1.33R_j$'
  - key: "d"
    text: '$R_i \leftarrow \frac{2}{3}R_i$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The four options are images on the slide. They were read from the embedded pictures and transcribed as text."
---

## Problem

Dalam Operasi Baris Elementer (OBE), yang tidak diperbolehkan adalah..

a. $R_i \leftrightarrow R_j$

b. $R_i \leftarrow 2R_j$

c. $R_i \leftarrow R_i + 1.33R_j$

d. $R_i \leftarrow \frac{2}{3}R_i$

## Hint

There are exactly three elementary row operations: swap two rows, scale one row by a nonzero constant, and add a multiple of one row to another row. Which option is none of these?

## Solution

The answer is **b**, $R_i \leftarrow 2R_j$.

The three elementary row operations are:

1. $R_i \leftrightarrow R_j$: interchange two rows (option a).
2. $R_i \leftarrow cR_i$ with $c \neq 0$: multiply a row by a nonzero constant (option d with $c = \frac{2}{3}$).
3. $R_i \leftarrow R_i + cR_j$ with $i \neq j$: add a multiple of another row to row $i$ (option c with $c = 1.33$).

Option b replaces row $i$ by twice row $j$, which throws row $i$ away instead of combining it with another row. It is not one of the three operations.
