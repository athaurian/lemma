---
id: "alin-ik22-lk-04-q08"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 8
question_label: "B3"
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
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$A$ diperoleh dari $B$ dengan menerapkan OBE. Kemungkinan $Coll(A)$ berbeda dengan $Coll(B)$, tetapi $Row(A)$ pasti sama dengan $Row(B)$.

## Hint

An elementary row operation is left multiplication by an invertible matrix. It preserves the row space, and it need not preserve the column space.

## Solution

**BENAR.** Applying OBE gives $A = EB$ with $E$ a product of elementary matrices, hence invertible. Then

$$Row(A) = Row(EB) = Row(B),$$

because the rows of $EB$ are linear combinations of the rows of $B$ and $B = E^{-1}A$ gives the reverse inclusion. The column space can change. For example

$$B = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \to A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix},$$

where $Coll(B) = \operatorname{span}\{(1,1)\}$ and $Coll(A) = \operatorname{span}\{(1,0)\}$, while $Row(B) = Row(A) = \operatorname{span}\{(1,1)\}$.
