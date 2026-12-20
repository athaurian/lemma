---
id: "alin-npc-lk-03-q21"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 21
question_label: "C1"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK3.pdf (p. 4)"
has_diagram: false
has_illegible: false
---

## Problem

$P$ matriks ortogonal, maka $(\det(P))^2 = 1$.

## Hint

An orthogonal matrix satisfies $P^TP = I$. Take determinants of both sides.

## Solution

**BENAR.** By definition $P^TP = I$. Taking determinants and using multiplicativity and $\det(P^T) = \det(P)$ gives $1 = \det(I) = \det(P^TP) = \det(P^T)\det(P) = (\det(P))^2$. The orthogonal matrices have determinant $1$ (rotations) or $-1$ (reflections).

## Rubric Notes

From the official answer key (Solusi LK3.pdf, Genap 2024/2025, item 3, 6 poin), verbatim:

> Matriks ortogonal P memenuhi sifat $P^T = P^{-1}$
>
> Artinya, $P^TP = I$ maka $\det(P^TP) = \det(P^T)\det(P) = \det(I) = 1$
>
> Karena $\det(P^T) = \det(P)$, maka: $\det(P)^2 = (\det(P))^2 = 1$
