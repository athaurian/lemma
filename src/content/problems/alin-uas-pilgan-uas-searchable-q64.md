---
id: 'alin-uas-pilgan-uas-searchable-q64'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 64
question_label: "64"
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\operatorname{Rank}(A) = 0$ dan $\operatorname{nulitas}(A) = 3$'
  - key: 'b'
    text: '$\operatorname{Rank}(A) = 3$ dan $\operatorname{nulitas}(A) = 1$'
  - key: 'c'
    text: '$\operatorname{Rank}(A) = 1$ dan $\operatorname{nulitas}(A) = 3$'
  - key: 'd'
    text: '$\operatorname{Rank}(A) = 2$ dan $\operatorname{nulitas}(A) = 2$'
correct_choice:
  - 'd'
verification: 'computed-verified'
verification_script: 'pipeline/verify/alin-uas-pilgan-uas-searchable-q64.py'
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 21)'
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A$ sebagai berikut.

$$A = \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix}$$

Maka pernyataan di bawah ini yang benar adalah...

## Hint

Row reduce $A$, then use rank plus nullity equals the number of columns.

## Solution

$A$ is $3 \times 4$. Row reduce:

$$A = \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix} \longrightarrow \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 0 & -4 & -4 & -4 \end{pmatrix} \longrightarrow \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$

since row $3$ equals $2\cdot(\text{row } 1) - 2\cdot(\text{row } 2)$. There are two pivots, so

$$\operatorname{Rank}(A) = 2, \qquad \operatorname{nulitas}(A) = 4 - 2 = 2.$$

The answer is **d**.
