---
id: "alin-ik22-lk-04-q06"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 6
question_label: "B1"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ matriks berordo $m \times n$. Ruang baris matriks $A$ terdiri atas $m$ baris-baris $A$.

## Hint

Compare the set of the $m$ rows with the set of everything they span. Which one is the row space, and what is its dimension?

## Solution

**SALAH.** The row space is the set of all linear combinations of the $m$ rows, not the set of the $m$ rows themselves:

$$Row(A) = \operatorname{span}\{\mathbf{r}_1, \dots, \mathbf{r}_m\} = \{c_1\mathbf{r}_1 + \dots + c_m\mathbf{r}_m : c_i \in \mathbb{R}\}.$$

It is a subspace of $\mathbb{R}^n$ of dimension $rank(A)$, which can be smaller than $m$. For example $A = \begin{bmatrix} 1 & 0 \\ 2 & 0 \end{bmatrix}$ has $m = 2$ rows, but $Row(A) = \{(c,0) : c \in \mathbb{R}\}$ contains $(3,0)$, which is not one of the rows. The two rows are also dependent, so they are not a basis.
