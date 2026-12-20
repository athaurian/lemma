---
id: "alin-ik22-lk-04-q03"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Basis, Ruang Baris, Ruang Kolom, Ruang Null (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-04"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK4_Basis CollRowNull April 2023 revKMJ.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jawablah soal berikut ini.

a. Matriks seperti apa yang paling mudah dilihat ranknya?

b. Bentuk EBT(A) mempunyai empat satu utama dan A berordo 6x6. Berpaka rank dan nulitas dari A?

c. Berapa rank dan nulitas matriks persegi berordo nxn yang mempunyai invers?

d. Berapa rank dan nulitas matriks persegi berordo nxn yang TIDAK mempunyai invers?

e. Jelaskan mengapa $dim(Row(A)) = dim(Coll(A))$.

f. Jika A berukuran mxn, maka rank(A) + nulitas(A) = ....

## Hint

Count pivots. Rank is the number of leading ones in an echelon form, and rank plus nullity equals the number of columns.

## Solution

a. A matrix already in row echelon form, and in particular a diagonal matrix. Its rank is simply the number of nonzero rows (or nonzero diagonal entries), since no reduction is needed.

b. Four leading ones means $rank(A) = 4$. Since $A$ is $6 \times 6$, $nulitas(A) = 6 - 4 = 2$.

c. If $A$ is invertible then every column has a pivot, so $rank(A) = n$ and $nulitas(A) = 0$.

d. If $A$ is not invertible then $rank(A) = r < n$, with $0 \le r \le n-1$, and $nulitas(A) = n - r \ge 1$. For example the zero matrix has rank $0$ and nullity $n$, and a singular matrix of rank $n-1$ has nullity $1$.

e. Both dimensions equal the number of pivots. Row reduction preserves $Row(A)$, so the nonzero rows of $EBT(A)$ form a basis of $Row(A)$, and their number is the number of pivots. The pivot columns of $A$ form a basis of $Coll(A)$, one per pivot. Hence $dim(Row(A)) = dim(Coll(A)) =$ number of pivots. Equivalently, $Row(A) = Coll(A^T)$ and $rank(A^T) = rank(A)$.

f. $rank(A) + nulitas(A) = n$, the number of columns of $A$ (the rank-nullity theorem).
