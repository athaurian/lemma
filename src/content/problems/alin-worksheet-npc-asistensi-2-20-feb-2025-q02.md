---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q02"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 2
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A = B$ untuk sembarang $x$ bilangan riil'
  - key: "b"
    text: 'Tidak mungkin $A = B$'
  - key: "c"
    text: '$A = B$ jika $x = 0$'
  - key: "d"
    text: 'Semua pilihan jawaban lainnya salah'
correct_choice: "b"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 4)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A$ dan $B$ sebagai berikut
$$A = \begin{pmatrix} -1 & 3 & x^2 + 2x + 1 \\ 2 & x & 2 \\ 1 & 0 & -5 \end{pmatrix}$$
$$B = \begin{pmatrix} -1 & 3 & -10 \\ 2 & 2x & 2 \\ 1 & 0 & -5 \end{pmatrix}$$
dengan $x$ adalah bilangan riil. Manakah pilihan jawaban di bawah ini yang benar

## Hint

Two matrices are equal exactly when every corresponding entry is equal. Compare the entries that depend on $x$ and see whether one value of $x$ can satisfy all of them.

## Solution

Compare the entries of $A$ and $B$ that involve $x$.

- Entry $(2,2)$: $x = 2x$, so $x = 0$.
- Entry $(1,3)$: $x^2 + 2x + 1 = -10$, that is $(x+1)^2 = -10$.

The second equation has no real solution, because $(x+1)^2 \ge 0$ for every real $x$ while $-10 < 0$. Although $x = 0$ satisfies the $(2,2)$ entry, at $x = 0$ the $(1,3)$ entries are $1$ and $-10$, which differ. Hence no real $x$ makes $A = B$, and the correct option is b.

Option c is false for the same reason, and option d is false because option b is true.