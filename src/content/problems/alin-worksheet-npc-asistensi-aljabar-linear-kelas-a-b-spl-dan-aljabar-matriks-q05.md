---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 5
question_label: "05"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 10-11)"
rubric_files: []
has_diagram: false
---

## Problem

$A$ dan $B$ matriks berordo $n \times n$, maka $(A+B)^{2} = A^{2} + 2AB + B^{2}$

## Hint

Expand $(A+B)(A+B)$ carefully. Matrix multiplication is not commutative.

## Solution

**Salah** (false). Expanding,

$$(A+B)^{2} = (A+B)(A+B) = A^{2} + AB + BA + B^{2}.$$

The middle term is $AB + BA$, not $2AB$: in general $AB \neq BA$, so $AB + BA \neq 2AB$.

A concrete counterexample:

$$A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}.$$

Then $A+B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ and $(A+B)^{2} = I_{2}$, while $A^{2} = B^{2} = O$ and

$$A^{2} + 2AB + B^{2} = 2 \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix} \neq I_{2}.$$
