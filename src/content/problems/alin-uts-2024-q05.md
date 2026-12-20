---
id: "alin-uts-2024-q05"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Salah"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uts-2024-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 13-14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) A dan B matriks berordo nxn, maka $(A + B)^2 = A^2 + 2AB + B^2$

## Hint

Expand $(A+B)^2$ as $(A+B)(A+B)$ and remember that matrix multiplication is not commutative.

## Solution

**Salah (false).**

$$(A+B)^2 = (A+B)(A+B) = A^2 + AB + BA + B^2.$$

This equals $A^2 + 2AB + B^2$ only when $AB = BA$. For a counterexample take
$$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \qquad B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}.$$
Then $AB = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ while $BA = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$, so $AB \neq BA$ and $(A+B)^2 \neq A^2 + 2AB + B^2$.