---
id: "alin-ik22-lk-04-q02"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jelaskan pengaruh operasi baris elementer pada

(1) $Coll(A)$

(2) $Row(A)$

(3) $Null(A)$

(4) Hubungan dependensi linear kolom-kolom.

Berikan contoh untuk memperjelas.

## Hint

One elementary row operation is left multiplication by an invertible matrix $E$. Ask what $E$ does to the equation $A\mathbf{x} = \mathbf{0}$ and to each column.

## Solution

Let $E$ be the elementary matrix of one row operation, so the reduced matrix is $EA$ with $E$ invertible.

(1) $Coll(A)$ can change. Take $A = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix}$ and apply $R_2 \leftarrow R_2 - R_1$, giving $EA = \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$. Then $Coll(A) = \operatorname{span}\{(1,1)\}$ while $Coll(EA) = \operatorname{span}\{(1,0)\}$, so the column spaces differ.

(2) $Row(A)$ is unchanged, $Row(EA) = Row(A)$. Each row of $EA$ is a linear combination of the rows of $A$, so $Row(EA) \subseteq Row(A)$. Since $E$ is invertible, $A = E^{-1}(EA)$ gives the reverse inclusion.

(3) $Null(A)$ is unchanged, $Null(EA) = Null(A)$. Because $E$ is invertible, $EA\mathbf{x} = \mathbf{0}$ iff $A\mathbf{x} = \mathbf{0}$.

(4) The linear dependence relations among the columns are preserved. Write the columns of $A$ as $\mathbf{c}_1, \dots, \mathbf{c}_n$. A coefficient vector $\boldsymbol{\alpha}$ satisfies $\sum_j \alpha_j \mathbf{c}_j = \mathbf{0}$ iff $E\left(\sum_j \alpha_j \mathbf{c}_j\right) = \sum_j \alpha_j E\mathbf{c}_j = \mathbf{0}$. The same coefficients solve both homogeneous systems, so the same columns are dependent or independent and every dependence has the same coefficients. The column vectors themselves do change.

In the example above, $A$ has columns $(1,1)$ and $(2,2)$ with $(2,2) = 2(1,1)$, and $EA$ has columns $(1,0)$ and $(2,0)$ with $(2,0) = 2(1,0)$. The relation $\mathbf{c}_2 = 2\mathbf{c}_1$ survives, while $Coll$ changed, $Row$ stayed $\operatorname{span}\{(1,2)\}$, and $Null$ stayed $\operatorname{span}\{(-2,1)\}$.
