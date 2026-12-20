---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 2
question_label: "NO 02"
points: null
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$det(A)$'
  - key: "b"
    text: '$operatorname{Tr}(A)$'
  - key: "c"
    text: '$det(A^{T}B)$'
  - key: "d"
    text: '$operatorname{Tr}(A^{T}B)$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 5-6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini adalah hasil kali dalam di M3x3 untuk matriks $A$ dan $B$ di M3x3

a. $\det(A)$

b. $\operatorname{Tr}(A)$

c. $\det(A^{T}B)$

d. $\operatorname{Tr}(A^{T}B)$

## Hint

An inner product on $M_{3\times 3}$ must accept a pair of matrices and satisfy the four axioms. Check the domain first, then positivity on $A = B$.

## Solution

**Jawaban: d, $\operatorname{Tr}(A^{T}B)$.**

For $A, B \in M_{3\times 3}$,
$$\langle A,B\rangle = \operatorname{Tr}(A^{T}B) = \sum_{i,j} a_{ij}b_{ij},$$
the Frobenius inner product. It satisfies the four axioms:

1. Symmetry: $\operatorname{Tr}(A^{T}B) = \operatorname{Tr}\bigl((A^{T}B)^{T}\bigr) = \operatorname{Tr}(B^{T}A)$.
2. Additivity: since the trace is linear in its argument, $\operatorname{Tr}\bigl((A+C)^{T}B\bigr) = \operatorname{Tr}(A^{T}B) + \operatorname{Tr}(C^{T}B)$.
3. Homogeneity: $\operatorname{Tr}\bigl((kA)^{T}B\bigr) = k\operatorname{Tr}(A^{T}B)$.
4. Positivity: $\operatorname{Tr}(A^{T}A) = \sum_{i,j} a_{ij}^{2} \ge 0$, with equality exactly when every entry of $A$ is zero.

The other options fail:

- a and b: $\det(A)$ and $\operatorname{Tr}(A)$ take a single matrix, so the domain is $M_{3\times 3}$, not $M_{3\times 3} \times M_{3\times 3}$.
- c: $\det(A^{T}B)$ fails positivity. With $A = B = \operatorname{diag}(1,0,0)$, $A^{T}B \ne 0$ but $\det(A^{T}B) = 0$, which gives $\langle A,A\rangle = 0$ for a nonzero $A$.

## Audit Notes

The slide header says T/F, but the item is an MCQ with options a to d and the answer slide prints "Jawaban: D".
