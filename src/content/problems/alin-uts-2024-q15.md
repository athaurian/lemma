---
id: "alin-uts-2024-q15"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 15
question_label: "15"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$A$ merupakan hasil kali matriks-matriks elementer"
  - key: "b"
    text: "Bentuk EBT dari $A$ adalah $I$"
  - key: "c"
    text: "SPL homogen $A\\mathbf{x} = 0$ hanya memiliki solusi trivial"
  - key: "d"
    text: "SPL $A\\mathbf{x} = \\mathbf{b}$ memiliki solusi"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 41-42)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A adalah matriks berukuran nxn. Kalimat berikut yang tidak ekuivalen dengan: $\det(A) > 0$ atau $\det(A) < 0$ adalah?

a. $A$ merupakan hasil kali matriks-matriks elementer

b. Bentuk EBT dari $A$ adalah $I$

c. SPL homogen $A\mathbf{x} = 0$ hanya memiliki solusi trivial

d. SPL $A\mathbf{x} = \mathbf{b}$ memiliki solusi

## Hint

Note that $\det(A) > 0$ or $\det(A) < 0$ simply means $\det(A) \neq 0$. List the statements equivalent to "$A$ is invertible" and look for the one that is weaker.

## Solution

The answer is **d**.

The condition $\det(A) > 0$ or $\det(A) < 0$ is exactly $\det(A) \neq 0$, which for a square matrix is equivalent to $A$ being invertible.

- **a.** $A$ is a product of elementary matrices $\iff$ $A$ is invertible (every elementary matrix is invertible, and every invertible matrix is a product of elementary ones).
- **b.** The reduced row echelon form of $A$ is $I$ $\iff$ $A$ is invertible.
- **c.** $A\mathbf{x} = 0$ has only the trivial solution $\iff$ the columns of $A$ are linearly independent $\iff$ $A$ is invertible.
- **d.** $A\mathbf{x} = \mathbf{b}$ has a solution does **not** require $A$ to be invertible: if $A$ is singular but $\mathbf{b}$ lies in the column space, the system is consistent with infinitely many solutions.

So d is not equivalent to $\det(A) \neq 0$.