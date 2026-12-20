---
id: "alin-npc-lk-02-q23"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 6
question_label: "B6"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Bentuk Eselon Baris Tereduksi dari A adalah I"
  - key: "b"
    text: "$A\\mathbf{x} = \\mathbf{b}$ konsisten dengan tepat satu solusi untuk setiap $\\mathbf{b}$"
  - key: "c"
    text: "$A\\mathbf{x} = \\mathbf{0}$ mempunyai solusi trivial"
  - key: "d"
    text: "$A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer"
correct_choice: null
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (p. 4)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Defective item: all four printed options are in fact equivalent to 'A has an inverse', so there is no single exception. No answer is guessed."
---

## Problem

Berikut ini pernyataan tentang matriks persegi A yang TIDAK ekuivalen dengan pernyataan "A mempunyai invers" adalah...

Catatan: Berikan penjelasan singkat pada jawaban Anda

a. Bentuk Eselon Baris Tereduksi dari A adalah I

b. $A\mathbf{x} = \mathbf{b}$ konsisten dengan tepat satu solusi untuk setiap $\mathbf{b}$

c. $A\mathbf{x} = \mathbf{0}$ mempunyai solusi trivial

d. $A$ dapat dinyatakan sebagai hasil kali matriks-matriks elementer

## Hint

Recall the invertible matrix theorem: for a square matrix, each of these conditions is equivalent to invertibility.

## Solution

Every one of the four options is equivalent to "$A$ is invertible", so as printed the item has no exception:

a. $A$ is invertible exactly when its reduced row echelon form is $I$.
b. $A$ is invertible exactly when $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.
c. $A$ is invertible exactly when $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.
d. $A$ is invertible exactly when it is a product of elementary matrices.

Hence all four options are equivalent, and no option is "not equivalent". The item is defective as printed (perhaps one option was meant to read "untuk suatu $\mathbf{b}$" instead of "untuk setiap $\mathbf{b}$").
