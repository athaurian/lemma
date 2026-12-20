---
id: "alin-ik22-lk-04-q01"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 1
question_label: "1"
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jelaskan syarat keanggotaan ketiga subruang berikut ini.

a. $Coll(A)$ adalah himpunan yang terdiri atas ....

b. $Row(A)$ adalah himpunan yang terdiri atas ....

c. $Null(A)$ adalah himpunan yang terdiri atas ....

d. $Rank(A)$ adalah ....

e. $Nulitas(A)$ adalah ....

## Hint

Every one of the five is a span or a dimension of a span: columns, rows, and solutions of the homogeneous system.

## Solution

Let $A$ be an $m \times n$ matrix.

a. $Coll(A) = \{A\mathbf{x} : \mathbf{x} \in \mathbb{R}^n\}$, the set of all linear combinations of the columns of $A$. It is a subspace of $\mathbb{R}^m$, and $\mathbf{b} \in Coll(A)$ iff $A\mathbf{x} = \mathbf{b}$ is consistent.

b. $Row(A) = \{\mathbf{y}^T A : \mathbf{y} \in \mathbb{R}^m\}$, the set of all linear combinations of the rows of $A$. It is a subspace of $\mathbb{R}^n$ and equals $Coll(A^T)$.

c. $Null(A) = \{\mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0}\}$, the solution set of the homogeneous system $A\mathbf{x} = \mathbf{0}$. It is a subspace of $\mathbb{R}^n$.

d. $Rank(A) = \dim(Row(A)) = \dim(Coll(A))$, the number of pivots (leading ones) in any echelon form of $A$.

e. $Nulitas(A) = \dim(Null(A)) = n - Rank(A)$, the number of free variables of $A\mathbf{x} = \mathbf{0}$.
