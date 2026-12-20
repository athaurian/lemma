---
id: "alin-worksheet-npc-asistensi-prauas-q01"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 1
question_label: "Slide 2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Matriks $P$ bersifat tunggal'
  - key: "b"
    text: '$\text{Rank}(A) = \text{rank}(D)$'
  - key: "c"
    text: '$\text{Rank}(A) = \text{rank}(P)$'
  - key: "d"
    text: 'Matriks $D$ bersifat tunggal'
correct_choice: "b"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

$A_{n \times n}$ dapat didiagonalkan oleh $P$ menjadi matriks $D$, maka...

a. Matriks $P$ bersifat tunggal

b. $\text{Rank}(A) = \text{rank}(D)$

c. $\text{Rank}(A) = \text{rank}(P)$

d. Matriks $D$ bersifat tunggal

## Hint

Write diagonalization as $A = PDP^{-1}$ and ask which quantity is forced to be equal. Multiplying by an invertible matrix does not change rank.

## Solution

**Answer: b.** Diagonalizability means $A = PDP^{-1}$ with $D$ diagonal and $P$ invertible. Since $P$ and $P^{-1}$ are invertible,

$$\text{rank}(A) = \text{rank}(PDP^{-1}) = \text{rank}(D),$$

because multiplication by an invertible matrix preserves rank. So b is always true.

The other options fail in general:

- a: $P$ is not unique. Its columns are eigenvectors, which can be rescaled, chosen differently inside an eigenspace, or reordered.
- c: $\text{rank}(A) = \text{rank}(P)$ fails, for example with $A = 0$: take $P = I_n$ and $D = 0$, then $\text{rank}(A) = 0$ but $\text{rank}(P) = n$.
- d: $D$ is not unique either, because the eigenvalues can be placed on the diagonal in any order (with the columns of $P$ reordered to match).

## Rubric Notes

Official answer printed on p. 3: Rank(A) = rank(D).
