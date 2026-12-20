---
id: "alin-npc-lk-02-q25"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 8
question_label: "C2"
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 5)"
rubric_files: []
has_diagram: false
---

## Problem

Jika A matriks persegi dan SPL $A\mathbf{x} = \mathbf{0}$ memiliki tak hingga banyak solusi, maka solusi SPL tersebut dapat dicari dengan metode invers.

## Hint

The inverse method needs $A^{-1}$. What does infinitely many solutions of the homogeneous system say about that?

## Solution

Salah (False). Infinitely many solutions of $A\mathbf{x} = \mathbf{0}$ mean that $A$ has a nontrivial null space, hence $A$ is singular and $A^{-1}$ does not exist. The inverse method $\mathbf{x} = A^{-1}\mathbf{b}$ cannot be applied. For example $A = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix}$ is singular and $A\mathbf{x} = \mathbf{0}$ has infinitely many solutions $(x, -x)$.
