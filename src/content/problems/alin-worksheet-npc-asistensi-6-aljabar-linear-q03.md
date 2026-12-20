---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 3
question_label: "Slide 8"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks A yang membentuk SPL homogen terdiri atas $n$ persamaan dan $n$ unknown. $\text{EBT}(A) = I$, maka $\operatorname{Rank}(A) = n$

True/False

## Hint

Elementary row operations preserve rank. What is the rank of the identity matrix?

## Solution

True. Elementary row operations do not change the row space and do not change the rank, so if $\text{EBT}(A) = I$ then

$$\operatorname{rank}(A) = \operatorname{rank}(I_n) = n.$$

Equivalently, the reduced row echelon form of the $n \times n$ matrix $A$ has a leading 1 in every row and every column, so the form has $n$ pivots. For a square matrix this is also equivalent to $A$ being invertible and to $\det(A) \neq 0$.