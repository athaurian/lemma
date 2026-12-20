---
id: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 4 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-4-aljabar-linear-pdf"
question_number: 3
question_label: "Slide 6"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Himpunan semua matriks yang determinannya negatif"
  - key: "b"
    text: "Himpunan semua matriks segitiga atas"
  - key: "c"
    text: "Himpunan semua matriks diagonal"
  - key: "d"
    text: "Himpunan semua matriks simetris dengan elemen diagonal utama nol semua"
correct_choice: "a"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 4 Aljabar Linear.pdf.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

V adalah ruang vektor terdiri atas semua matriks $N \times N$. Subhimpunan M berikut ini yang bukan subruang V adalah

a. Himpunan semua matriks yang determinannya negatif

b. Himpunan semua matriks segitiga atas

c. Himpunan semua matriks diagonal

d. Himpunan semua matriks simetris dengan elemen diagonal utama nol semua

## Hint

A subset of a vector space is a subspace only if it contains the zero vector and is closed under addition and scalar multiplication. Test the zero matrix first.

## Solution

**Answer: a.** The set of matrices with negative determinant is not a subspace.

- The zero matrix $O$ has $\det(O) = 0$, which is not negative, so $O$ is not in the set, while every subspace must contain the zero vector.
- It is not closed under addition either: $A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ and $B = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$ both have determinant $-1 < 0$, but $A + B = O$ has determinant $0$.

The other sets are subspaces of the $N \times N$ matrices: upper triangular matrices, diagonal matrices, and symmetric matrices with zero diagonal all contain $O$ and are closed under addition and scalar multiplication, since both operations preserve symmetry and zero diagonal entries. Hence the only set that is not a subspace is a.
