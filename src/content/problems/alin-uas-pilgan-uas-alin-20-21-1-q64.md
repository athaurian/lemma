---
id: "alin-uas-pilgan-uas-alin-20-21-1-q64"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 64
question_label: "64"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "vector-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Rank}(A) = 0$ dan $\operatorname{nulitas}(A) = 3$'
  - key: "b"
    text: '$\operatorname{Rank}(A) = 3$ dan $\operatorname{nulitas}(A) = 1$'
  - key: "c"
    text: '$\operatorname{Rank}(A) = 1$ dan $\operatorname{nulitas}(A) = 3$'
  - key: "d"
    text: '$\operatorname{Rank}(A) = 2$ dan $\operatorname{nulitas}(A) = 2$'
correct_choice:
  - "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q64.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diberikan matriks $A$ sebagai berikut.
$$A = \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix}$$
Maka pernyataan di bawah ini yang benar adalah...

## Hint

Row-reduce the $3 \times 4$ matrix. Nullity is $4 - \operatorname{rank}$.


## Solution

Row-reduce $A$:

$$\begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix} \xrightarrow{R_3 \leftarrow R_3 - 2R_1} \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 0 & -4 & -4 & -4 \end{pmatrix} \xrightarrow{R_3 \leftarrow R_3 + 2R_2} \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}.$$

Equivalently $R_3 = 2R_1 - 2R_2$, so the third row is dependent, while the first two rows are not multiples of each other. Hence
$$\operatorname{Rank}(A) = 2, \qquad \operatorname{nulitas}(A) = 4 - 2 = 2.$$

The answer is **d**.
