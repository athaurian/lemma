---
id: "alin-uts-2024-q20"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 20
question_label: "20"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Mempunyai tak hingga solusi"
  - key: "b"
    text: "Mempunyai solusi tunggal"
  - key: "c"
    text: "Tidak konsisten"
  - key: "d"
    text: "Memiliki 2 parameter bebas"
  - key: "e"
    text: "Memiliki tiga 1-utama"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 54-55)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck answers 'Mempunyai solusi tunggal'. Strictly, a 5x3 system of rank 3 that is consistent does have a unique solution, so the key is the deck's intended answer rather than a theorem: with 5 equations and 3 unknowns the system is over-determined and generally has no solution."
---

## Problem

A adalah matriks berordo 5x3. Berikut ini pernyataan mana yang selalu SALAH tentang SPL $A\mathbf{x} = \mathbf{b}$?

a. Mempunyai tak hingga solusi

b. Mempunyai solusi tunggal

c. Tidak konsisten

d. Memiliki 2 parameter bebas

e. Memiliki tiga 1-utama

## Hint

With 3 unknowns, count the pivots: at most 3 leading ones, and the number of free parameters is $3 - \operatorname{rank}(A)$. The system is over-determined because it has more equations than unknowns.

## Solution

The answer given in the source is **b, "Mempunyai solusi tunggal"**.

Since $A$ is $5 \times 3$, we have $\operatorname{rank}(A) \le 3$ and at most three leading ones, so:

- **a** can happen (for example rank 2 with a consistent system, one free parameter).
- **c** can happen (any $\mathbf{b}$ outside the column space).
- **d** can happen (rank 1, consistent: $3 - 1 = 2$ free parameters).
- **e** can happen (rank 3).
- **b** the source rules out: a $5 \times 3$ system is over-determined, and a unique solution would require the three columns to be pivot columns together with consistency of all five equations.

[Verification Note: the argument for b is a heuristic. A consistent $5 \times 3$ system of rank 3 does have a unique solution (for example $A = \begin{pmatrix} I_3 \\ 0 \\ 0 \end{pmatrix}$, $\mathbf{b} = (b_1,b_2,b_3,0,0)^T$), so strictly none of the statements is always false. The option b is what the source marks.]