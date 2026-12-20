---
id: "alin-npc-lk-03-q23"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 23
question_label: "C3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK03_Kunci.pdf (p. 11)"
has_diagram: false
has_illegible: false
---

## Problem

$AB$ belum tentu sama dengan $BA$, maka $\det(AB)$ belum tentu sama dengan $\det(BA)$.

## Hint

The matrices $AB$ and $BA$ can differ, but what does the determinant do with a product?

## Solution

**SALAH.** Even when $AB \neq BA$, their determinants are always equal: $\det(AB) = \det(A)\det(B) = \det(B)\det(A) = \det(BA)$, because the determinant is a real number and real multiplication is commutative. For example $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$ give $AB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ and $BA = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix}$, which are different matrices, yet $\det(AB) = \det(BA) = 1$.

## Rubric Notes

From the official answer key (LK03_Kunci.pdf, Genap 2022/2023, section C item 3, 10 poin), verbatim:

> SALAH
>
> $\det(ABC) = \det(A)\det(B)\det(C)$ [sifat determinan]
>
> $= \det(B)\det(A)\det(C)$ [karena sifat komutatif perkalian bilangan-bilangan real. Catatan: nilai determinan berupa bilangan real]
>
> $= \det(BAC)$
