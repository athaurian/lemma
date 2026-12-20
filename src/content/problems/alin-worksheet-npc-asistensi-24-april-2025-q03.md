---
id: "alin-worksheet-npc-asistensi-24-april-2025-q03"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Soal RHKD Aljabar Linear (24 April 2025)"
paper_slug: "alin-worksheet-npc-asistensi-24-april-2025"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-24-april-2025-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi 24 April 2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source slide prints an (S) marker after the statement; it is an answer annotation, not part of the statement."
---

## Problem

Jika $a$ merupakan solusi SPL $A^{T}x = 0$, maka $a \cdot b = 0$ untuk setiap vektor $b$ di $\operatorname{Row}(A)$.

## Hint

What space is $\operatorname{Null}(A^{T})$ the orthogonal complement of? Compare $\operatorname{Row}(A)$ with $\operatorname{Coll}(A)$.

## Solution

**Salah.**

$a$ solves $A^{T}x = 0$ exactly when $a \in \operatorname{Null}(A^{T})$. Since $\operatorname{Row}(A^{T}) = \operatorname{Coll}(A)$,

$$\operatorname{Null}(A^{T}) = \operatorname{Coll}(A)^{\perp},$$

so $a$ is orthogonal to every vector in the column space of $A$, not to every vector in the row space.

A counterexample: take $A = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$. Then $A^{T} = \begin{pmatrix} 1 & 0 \\ 1 & 0 \end{pmatrix}$, so $A^{T}x = 0$ means $x_1 = 0$, and $a = (0, 1)$ is a solution. But $b = (1, 1) \in \operatorname{Row}(A)$ and $a \cdot b = 1 \neq 0$.

The correct statement would be: if $A^{T}a = 0$, then $a \cdot b = 0$ for every $b \in \operatorname{Coll}(A)$.
