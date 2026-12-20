---
id: "alin-npc-lk-07-q26"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 15
question_label: "B2"
points: 5
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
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

2. A ekuivalen baris dengan B, maka A dan B mempunyai nilai eigen yang sama.

Benar/Salah

Alasan/penjelasan:

## Hint

Elementary row operations preserve the solution set of a system, not the eigenvalues. Look for a small counterexample.

## Solution

**Salah.** Elementary row operations preserve the solution space of a linear system, but they change the eigenvalues in general.

Counterexample:
$$A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix} \sim B = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}.$$
Both row-reduce to the identity, so $A$ and $B$ are row equivalent. The eigenvalues of $A$ are $2$ and $3$, while the only eigenvalue of $B$ is $1$ (with algebraic multiplicity $2$).

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, p. 14), bobot 5: SALAH. Counter example: $A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$ ekuivalen baris dengan $B = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$. Nilai eigen $A$ adalah 2 dan 3, sedangkan nilai eigen $B$ adalah 1.