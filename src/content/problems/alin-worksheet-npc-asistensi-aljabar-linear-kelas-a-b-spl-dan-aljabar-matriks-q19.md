---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q19"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 19
question_label: "18"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A + B^{T}$'
  - key: "b"
    text: '$A^{T} + B^{T}$'
  - key: "c"
    text: '$A \times B$'
  - key: "d"
    text: '$B^{T} \times A^{T}$'
correct_choice:
  - "a"
  - "c"
  - "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 38-39)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan dua matriks sebagai berikut

$$A = \begin{pmatrix} -1 & 0 & 6 \\ 3 & 4 & 7 \end{pmatrix}, \qquad B = \begin{pmatrix} 3 & 0 \\ 9 & 2 \\ -4 & 2 \end{pmatrix}$$

Dari operasi-operasi berikut, manakah yang hasilnya terdefinisi (jawaban bisa lebih dari satu)

(a) $A + B^{T}$

(b) $A^{T} + B^{T}$

(c) $A \times B$

(d) $B^{T} \times A^{T}$

## Hint

Write down the order of $A$, of $B$, and of each transpose. Addition needs equal orders, and a product needs matching inner sizes.

## Solution

$A$ is $2 \times 3$ and $B$ is $3 \times 2$, so $A^{T}$ is $3 \times 2$ and $B^{T}$ is $2 \times 3$.

- (a) $A + B^{T}$: both are $2 \times 3$, so it is **terdefinisi** (the result is $2 \times 3$).
- (b) $A^{T} + B^{T}$: $3 \times 2$ against $2 \times 3$, not equal, so it is **tidak terdefinisi**.
- (c) $A \times B$: $(2 \times 3)(3 \times 2)$, inner sizes match, **terdefinisi** (the result is $2 \times 2$).
- (d) $B^{T} \times A^{T}$: $(2 \times 3)(3 \times 2)$, inner sizes match, **terdefinisi** (the result is $2 \times 2$).

Hence the defined operations are (a), (c), and (d).
