---
id: "alin-quiz-03-2024-q32"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 3 Aljabar Linear (D) Gasal 2024/2025"
paper_slug: "alin-quiz-03-2024"
question_number: 32
question_label: "32"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Persamaan normal mempunyai matriks koefisiennya persegi'
  - key: 'b'
    text: 'Jika kolom-kolom $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal'
  - key: 'c'
    text: 'Persamaan normal selalu konsisten'
  - key: 'd'
    text: 'Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal'
  - key: 'e'
    text: 'Jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\mathbf{x} = \mathbf{b}$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 3 (15 November 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 3 2024 bahas.pdf (p. 2)"
has_diagram: false
---

## Problem

Diberikan $A\mathbf{x} = \mathbf{b}$, berikut ini merupakan pernyataan tentang penyelesaian yang SALAH

a. Persamaan normal mempunyai matriks koefisiennya persegi

b. Jika kolom-kolom $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal

c. Persamaan normal selalu konsisten

d. Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal

e. Jika $A\mathbf{x} = \mathbf{b}$ konsisten, maka penyelesaian kuadrat terkecilnya sama dengan penyelesaian $A\mathbf{x} = \mathbf{b}$

## Hint

Uniqueness of the least squares solution depends on the columns of $A$, through invertibility of $A^T A$.

## Solution

- a is true: the normal equation is $A^T A\mathbf{x} = A^T\mathbf{b}$ and $A^T A$ is $n \times n$.
- b is true: independent columns make $A^T A$ invertible, so the solution is unique.
- c is true: $A^T\mathbf{b}$ always lies in $\text{Coll}(A^T) = \text{Coll}(A^T A)$, so the normal equation is consistent.
- d is FALSE: independence of the rows does not make $A^T A$ invertible. For a wide matrix such as $A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$ the rows are independent, but $A^T A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ is singular, so the least squares solution is not unique (any multiple of $(0,0,1)$ can be added).
- e is true: when $A\mathbf{x} = \mathbf{b}$ is consistent, the residual $0$ is minimal, so the least squares solutions are exactly the solutions of the system.

## Rubric Notes

Official answer (verbatim): Jika baris-baris $A$ bebas linear, maka solusi kuadrat terkecilnya tunggal.