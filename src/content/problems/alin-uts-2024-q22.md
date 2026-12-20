---
id: "alin-uts-2024-q22"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 22
question_label: "22"
points: null
language: "id"
topics:
  - "linear-systems"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: "$\\operatorname{Det}(A^2) > 0$"
  - key: "B"
    text: "$\\operatorname{Det}(AA^{T}) > 0$"
  - key: "C"
    text: "$A$ mempunyai inverse"
  - key: "D"
    text: "$A\\mathbf{x} = 0$ mempunyai solusi trivial saja"
  - key: "E"
    text: "Semua jawaban di atas BENAR"
correct_choice: "E"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 59-60)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks persegi dan system linear $A\mathbf{x} = \mathbf{b}$ mempunyai tepat satu penyelesaian, maka dapat disimpulkan

A. $\operatorname{Det}(A^2) > 0$

B. $\operatorname{Det}(AA^{T}) > 0$

C. $A$ mempunyai inverse

D. $A\mathbf{x} = 0$ mempunyai solusi trivial saja

E. Semua jawaban di atas BENAR

## Hint

For a square matrix, exactly one solution for every right-hand side means the coefficient matrix is invertible. Then use $\det(A^2) = \det(A)^2$ and $\det(AA^{T}) = \det(A)^2$.

## Solution

The answer is **E**.

If $A$ is square and $A\mathbf{x} = \mathbf{b}$ has exactly one solution, then $A$ is invertible:

- **C.** $A$ has an inverse, hence $\det(A) \neq 0$.
- **D.** $A\mathbf{x} = 0$ has only the trivial solution $\mathbf{x} = A^{-1}0 = 0$.
- **A.** $\det(A^2) = \det(A)^2 > 0$, since $\det(A) \neq 0$ (the square of a nonzero real number is positive).
- **B.** $\det(AA^{T}) = \det(A)\det(A^{T}) = \det(A)^2 > 0$.

All four statements are true, so E is the answer.