---
id: "alin-npc-lk-07-q25"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 14
question_label: "B1"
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
correct_choice: "B"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (p. 14)"
has_diagram: false
---

## Problem

1. Jika vektor v adalah vektor eigen matriks A, maka kv juga vektor eigen asalkan k ≠ 0.

Benar/Salah

Alasan/penjelasan:

## Hint

Use $A\mathbf{v} = \lambda\mathbf{v}$ and pull the scalar out of the product $A(k\mathbf{v})$.

## Solution

**Benar.** Let $\mathbf{v}$ be an eigenvector of $A$ with eigenvalue $\lambda$, so $A\mathbf{v} = \lambda\mathbf{v}$, and let $k \neq 0$. Then
$$A(k\mathbf{v}) = k(A\mathbf{v}) = k(\lambda\mathbf{v}) = \lambda(k\mathbf{v}),$$
and $k\mathbf{v} \neq \mathbf{0}$. Hence $k\mathbf{v}$ is again an eigenvector of $A$ with the same eigenvalue $\lambda$.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 14), bobot 5: BENAR. Misalnya $\mathbf{v}$ vektor eigen yang bersesuaian dengan nilai eigen $a$, maka $A\mathbf{v} = a\mathbf{v}$. Kalikan kedua ruas dengan $k$, diperoleh $kA\mathbf{v} = ka\mathbf{v}$, yaitu $A(k\mathbf{v}) = a(k\mathbf{v})$. Jadi $k\mathbf{v}$ merupakan vektor eigen yang bersesuaian dengan nilai eigen $a$.