---
id: "alin-uas-jawab-pg-uas-1-q64"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 64
question_label: "64"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\operatorname{Rank}(A) = 0$ dan $\\operatorname{nulitas}(A) = 3$"
  - key: "b"
    text: "$\\operatorname{Rank}(A) = 3$ dan $\\operatorname{nulitas}(A) = 1$"
  - key: "c"
    text: "$\\operatorname{Rank}(A) = 1$ dan $\\operatorname{nulitas}(A) = 3$"
  - key: "d"
    text: "$\\operatorname{Rank}(A) = 2$ dan $\\operatorname{nulitas}(A) = 2$"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 21)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 21)"
has_diagram: false
audit_notes:
  - "No key marking. The answer was derived and it agrees with the saved answer."
---

## Problem

Diberikan matriks $A$ sebagai berikut.

$$A = \begin{pmatrix} 2 & 2 & 2 & 2 \\ 0 & 2 & 2 & 2 \\ 4 & 0 & 0 & 0 \end{pmatrix}$$

Maka pernyataan di bawah ini yang benar adalah...

a. $\operatorname{Rank}(A) = 0$ dan $\operatorname{nulitas}(A) = 3$

b. $\operatorname{Rank}(A) = 3$ dan $\operatorname{nulitas}(A) = 1$

c. $\operatorname{Rank}(A) = 1$ dan $\operatorname{nulitas}(A) = 3$

d. $\operatorname{Rank}(A) = 2$ dan $\operatorname{nulitas}(A) = 2$

## Hint

Row reduce. Notice that the third row is a combination of the first two.

## Solution

The answer is **d**. The third row is $2R_1 - 2R_2 = (4,0,0,0)$, while the first two rows are not multiples of each other, so $\operatorname{Rank}(A) = 2$. The matrix has $4$ columns, so by rank-nullity $\operatorname{nulitas}(A) = 4 - 2 = 2$.

## Rubric Notes

Source markings: no highlight, the saved answer is d.
