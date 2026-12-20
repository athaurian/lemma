---
id: "alin-uas-pilgan-uas-alin-20-21-1-q02"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 2
question_label: "2"
points: 1
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: 'True'
  - key: "False"
    text: 'False'
correct_choice:
  - "False"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A = PDP^{-1}$ dengan $D$ matriks diagonal, maka $D$ juga merupakan hasil diagonalisasi dari $A^k$ dengan $k$ bilangan bulat positif.

## Hint

Raise the factorization to the $k$-th power and look at the middle factor.

## Solution

From $A = PDP^{-1}$ and $P^{-1}P = I$, induction on $k$ gives

$$A^k = PD^kP^{-1}.$$

Because $D$ is diagonal, $D^k$ is diagonal too (its entries are the $k$-th powers of the diagonal entries of $D$). Hence the diagonal matrix in the diagonalization of $A^k$ is $D^k$, not $D$. The two coincide only in special cases ($k = 1$, or diagonal entries in $\{0, 1\}$).

Example: $A = D = \begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ and $k = 2$ give $A^2 = \begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix} = D^2 \neq D$. The statement is **False**.
