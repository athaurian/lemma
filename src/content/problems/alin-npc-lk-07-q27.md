---
id: "alin-npc-lk-07-q27"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 16
question_label: "B3"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "S"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 14)"
has_diagram: false
---

## Problem

3. Diketahui bahwa dua vektor eigen saling bebas linear, dapat disimpulkan bahwa mereka berasal dari ruang eigen yang berbeda.

Benar/Salah

Alasan/penjelasan:

## Hint

An eigenspace can have dimension larger than one. Can two independent eigenvectors live in the same eigenspace?

## Solution

**Salah.** Two linearly independent eigenvectors can belong to the same eigenspace, namely when its dimension (the geometric multiplicity) is at least $2$.

Example: $A = I_{2}$. Both $\mathbf{e}_{1} = (1,0)$ and $\mathbf{e}_{2} = (0,1)$ are linearly independent eigenvectors, but both come from the same eigenspace $E_{1} = \mathbb{R}^{2}$. In general, a basis of an eigenspace of dimension $\ge 2$ consists of independent eigenvectors that all share one eigenvalue.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 14), bobot 5: SALAH. Misalkan $a$ nilai eigen dengan multiplisitas geometri lebih besar dari 1, misalnya 2. Maka basis dari $E_{a}$ terdiri atas dua vektor yang bebas linear dan mereka berasal dari $E_{a}$.