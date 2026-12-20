---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q18"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 18
question_label: "17"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$A - B = O$ maka $A = B$'
  - key: "b"
    text: '$kA = kB$ maka $A = B$'
  - key: "c"
    text: '$(A)_{ij} = (B)_{ij}$ untuk $i = 1, 2, \dots, n$ dan $j = 1, 2, \dots, m$'
  - key: "d"
    text: '$A + B = 2A$, maka $A = B$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 36-37)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan dua matriks berordo sama $n \times m$, maka pernyataan yang bisa **SALAH** adalah

Select one:

a. $A - B = O$ maka $A = B$

b. $kA = kB$ maka $A = B$

c. $(A)_{ij} = (B)_{ij}$ untuk $i = 1, 2, \dots, n$ dan $j = 1, 2, \dots, m$

d. $A + B = 2A$, maka $A = B$

## Hint

Scalar cancellation fails when the scalar is zero. Try $k = 0$.

## Solution

**b. $kA = kB$ maka $A = B$.**

For $k = 0$ both sides are the zero matrix, $0 \cdot A = 0 \cdot B = O$, even when $A \neq B$. So b can be false.

The other statements hold:

- a: $A - B = O$ means $A = B$ entrywise.
- c: equal entries $(A)_{ij} = (B)_{ij}$ for every $i, j$ is exactly the definition of $A = B$.
- d: $A + B = 2A$ gives $B = A$ after subtracting $A$ from both sides.

If $k \neq 0$ were assumed, b would be true as well.
