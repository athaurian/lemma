---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q124"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
    text: '$\operatorname{Rank}(A) = 0$ dan $\operatorname{nulitas}(A) = 3$'
  - key: "b"
    text: '$\operatorname{Rank}(A) = 3$ dan $\operatorname{nulitas}(A) = 1$'
  - key: "c"
    text: '$\operatorname{Rank}(A) = 1$ dan $\operatorname{nulitas}(A) = 3$'
  - key: "d"
    text: '$\operatorname{Rank}(A) = 2$ dan $\operatorname{nulitas}(A) = 2$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 41)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected."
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

Row reduce $A$, then use rank-nullity with the number of columns.

## Solution

Let $R_{1}, R_{2}, R_{3}$ be the rows. Since $R_{1} - \tfrac{1}{2}R_{3} = [2, 2, 2, 2] - [2, 0, 0, 0] = [0, 2, 2, 2] = R_{2}$, the rows are dependent. $R_{1}$ and $R_{3}$ are not multiples of each other, so $\operatorname{Rank}(A) = 2$. With four columns,

$$\operatorname{nulitas}(A) = 4 - 2 = 2.$$

The answer is **d**. A SymPy check confirms rank 2 and nullity 2.
