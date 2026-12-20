---
id: "alin-uts-2024-q21"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 21
question_label: "21"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: "1"
    text: "$(A^{T})^{-1} = (A^{-1})^{T}$"
  - key: "2"
    text: "$A(A^{T}(AA^{T})^{-1}) = I$"
  - key: "3"
    text: "$(AA^{T})^{-1} = (A^{T})^{-1}A^{-1}$"
  - key: "4"
    text: "$AA^{T} = A^{T}A$"
correct_choice: "4"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uts-2024-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 56-58)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source does not print option letters; options are numbered 1-4 as the deck refers to 'opsi 4'."
  - "The quiz screenshot shows option 1 selected, but the deck's worked solution proves options 1-3 and refutes option 4."
---

## Problem

Diberikan matriks $A$ sedemikian hingga $A^{T}A$ mempunyai inverse maka pernyataan berikut benar, **kecuali…**

1. $(A^{T})^{-1} = (A^{-1})^{T}$

2. $A(A^{T}(AA^{T})^{-1}) = I$

3. $(AA^{T})^{-1} = (A^{T})^{-1}A^{-1}$

4. $AA^{T} = A^{T}A$

## Hint

For an invertible matrix, transposition and inversion commute, and the inverse of a product reverses the order. Try a small non-symmetric matrix to test the last identity.

## Solution

The answer is **4**.

Assuming $A$ is square and invertible (so that $A^{T}A$ invertible makes $A$ invertible):

1. **True.** $A^{T}((A^{-1})^{T}) = (A^{-1}A)^{T} = I^{T} = I$ and $((A^{-1})^{T})A^{T} = (AA^{-1})^{T} = I$, so $(A^{T})^{-1} = (A^{-1})^{T}$.
2. **True.** $A(A^{T}(AA^{T})^{-1}) = (AA^{T})(AA^{T})^{-1} = I$.
3. **True.** By the product rule with $B = A$ and $C = A^{T}$, $(AA^{T})^{-1} = (A^{T})^{-1}A^{-1}$.
4. **False in general.** For $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$,
   $$AA^{T} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \qquad A^{T}A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix},$$
   which differ. So $AA^{T} = A^{T}A$ is the statement that is not true.