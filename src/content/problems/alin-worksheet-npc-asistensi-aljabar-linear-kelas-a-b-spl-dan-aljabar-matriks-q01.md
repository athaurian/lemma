---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 1
question_label: "01"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $A$, $B$, $C$, $D$, dan $E$ adalah matriks dengan ukuran sebagai berikut.

| $A$ | $B$ | $C$ | $D$ | $E$ |
| --- | --- | --- | --- | --- |
| $4 \times 5$ | $4 \times 5$ | $5 \times 2$ | $4 \times 2$ | $5 \times 4$ |

Tentukan apakah ekspresi matriks di bawah ini terdefinisi ata tidak, jika terdefinisi, berikan nilai ordo dari matriks tersebut

a. $BA$

b. $E (AC)$

c. $AB^{T}$

d. $E(A+B)$

e. $E^{T} A$

## Hint

A product $XY$ is defined only when the number of columns of $X$ equals the number of rows of $Y$. Work out the order of each intermediate product before deciding.

## Solution

A product is defined when its inner sizes match: an $m \times n$ matrix times an $n \times p$ matrix gives an $m \times p$ matrix.

- a. $B$ is $4 \times 5$ and $A$ is $4 \times 5$. The inner sizes are $5$ and $4$, so $BA$ **tidak terdefinisi**.
- b. $AC$ is $(4 \times 5)(5 \times 2) = 4 \times 2$. Then $E(AC)$ is $(5 \times 4)(4 \times 2) = 5 \times 2$, so it is **terdefinisi** with order $5 \times 2$.
- c. $B^{T}$ is $5 \times 4$, so $AB^{T}$ is $(4 \times 5)(5 \times 4) = 4 \times 4$, **terdefinisi** with order $4 \times 4$.
- d. $A + B$ is $4 \times 5$, so $E(A+B)$ is $(5 \times 4)(4 \times 5) = 5 \times 5$, **terdefinisi** with order $5 \times 5$.
- e. $E^{T}$ is $4 \times 5$ and $A$ is $4 \times 5$. The inner sizes are $5$ and $4$, so $E^{T}A$ **tidak terdefinisi**.
