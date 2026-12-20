---
id: "alin-uts-2024-q09"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 22-23)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(Benar/Salah) Diketahui bahwa matriks $A^*$ adalah bentuk eselon baris tereduksi dari matriks $A$, dan SPL $A\mathbf{x} = \mathbf{b}$ mempunyai tak hingga banyak solusi, maka terdapat kolom pada $A^*$ yang tidak memuat satu utama.

## Hint

Infinitely many solutions means the system is consistent and some variable is free. What does a free variable correspond to in the reduced row echelon form?

## Solution

**Benar.**

If $A\mathbf{x} = \mathbf{b}$ has infinitely many solutions, then it is consistent and the solution set has at least one free variable. The number of free variables is $n - \operatorname{rank}(A)$, where $n$ is the number of columns (unknowns), so $\operatorname{rank}(A) < n$.

The rank is exactly the number of leading ones (pivot positions) in the reduced row echelon form $A^*$. Since $A^*$ has $n$ columns and fewer than $n$ leading ones, at least one column of $A^*$ contains no leading one. That column is a free column, corresponding to a free variable.