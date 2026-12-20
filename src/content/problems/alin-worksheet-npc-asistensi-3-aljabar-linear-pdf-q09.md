---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 9
question_label: "Slide 18"
points: null
language: "id"
topics:
  - "determinants"
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "A"
    text: '$\det(A^2)=1$'
  - key: "B"
    text: '$\det(A)-\det(A^{-1})=0$'
  - key: "C"
    text: '$\det(A^T A)=1$'
  - key: "D"
    text: "Semua jawaban benar"
  - key: "E"
    text: '$\det(A^{-1} A^T)=1$'
correct_choice: "D"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 18-19)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Slide 19 is the handwritten answer slide and circles D."
---

## Problem

Diberikan matriks ortogonal $A$ dimana $A^{-1} = A^{T}$ maka

A. $\det(A^2)=1$

B. $\det(A)-\det(A^{-1})=0$

C. $\det(A^T A)=1$

D. Semua jawaban benar

E. $\det(A^{-1} A^T)=1$

## Hint

For an orthogonal matrix, $A^T A = I$ and $\det(A) = \pm 1$. Check each option with the multiplicative property $\det(XY) = \det(X)\det(Y)$.

## Solution

Since $A$ is orthogonal, $A^T A = I$ and $\det(A) = \pm 1$, because

$$\det(A^T A) = \det(A^T)\det(A) = \det(A)^2 = \det(I) = 1.$$

Check each option:

- A. $\det(A^2) = \det(A)^2 = (\pm 1)^2 = 1$.
- B. $\det(A^{-1}) = \frac{1}{\det(A)} = \det(A)$ since $\det(A) = \pm 1$, so $\det(A) - \det(A^{-1}) = 0$.
- C. $\det(A^T A) = \det(I) = 1$.
- E. $A^{-1} = A^T$, so $A^{-1}A^T = (A^T)^2$ and $\det((A^T)^2) = \det(A^T)^2 = 1$.

Every option is true, so the answer is **D**, semua jawaban benar.