---
id: "alin-worksheet-npc-asistensi-9-aljabar-linear-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 9 Aljabar Linear (27 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-9-aljabar-linear"
question_number: 2
question_label: "Latihan Soal 2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "TRUE"
    text: "True"
  - key: "FALSE"
    text: "False"
correct_choice: "TRUE"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 9 Aljabar Linear.pdf (p. 6)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck's solution slide (p. 7) prints the answer True."
---

## Problem

Diberikan matriks $A$ yang dapat didiagonalkan, maka $(A^5)^{-1}$ dapat didiagonalkan.

## Hint

Write $A=PDP^{-1}$ with $D$ diagonal, raise the factorization to the fifth power, and then invert. The inverse exists only when no eigenvalue of $A$ is zero.

## Solution

**True.** Because $A$ is diagonalizable, we can write $A=PDP^{-1}$ with $P$ invertible and $D$ diagonal. Then

$$A^5=(PDP^{-1})^5=PD^5P^{-1}.$$

The expression $(A^5)^{-1}$ is defined only when $A^5$ is invertible, which happens exactly when $0$ is not an eigenvalue of $A$, that is, when every diagonal entry of $D^5$ is nonzero. Under that assumption

$$(A^5)^{-1}=(PD^5P^{-1})^{-1}=P\,(D^5)^{-1}P^{-1}=PD^{-5}P^{-1},$$

and $D^{-5}$ is diagonal because $D$ is. Hence $(A^5)^{-1}$ is diagonalizable, and the same $P$ diagonalizes it.