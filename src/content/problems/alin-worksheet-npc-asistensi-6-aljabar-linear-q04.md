---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 4
question_label: "Slide 10"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Rank}(A) = \operatorname{Rank}(B)$'
  - key: "b"
    text: '$\text{Basis Coll}(A) = \text{Basis Coll}(B)$'
  - key: "c"
    text: "Semua jawaban lainnya SALAH"
  - key: "d"
    text: '$\text{Basis Null}(A) = \text{Basis Null}(B)$'
  - key: "e"
    text: '$\text{Basis Row}(A) = \text{Basis Row}(B)$'
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 10)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Option c is a meta-option about the other options. Once a, d and e are seen to be true it is also false, but the deck singles out b on its answer slide (p. 12), so correct_choice records b."
---

## Problem

Diketahui bahwa A dan B ekuivalen baris, maka pernyataan berikut ini yang SALAH adalah

a. $\operatorname{Rank}(A) = \operatorname{Rank}(B)$

b. $\text{Basis Coll}(A) = \text{Basis Coll}(B)$

c. Semua jawaban lainnya SALAH

d. $\text{Basis Null}(A) = \text{Basis Null}(B)$

e. $\text{Basis Row}(A) = \text{Basis Row}(B)$

## Hint

Row equivalence preserves everything computed from the rows, such as the row space and the null space. The column space is computed from the columns, so look for a counterexample there.

## Solution

The false statement is b. If $B$ is obtained from $A$ by elementary row operations, then $A$ and $B$ have the same row space and the same null space, and in particular the same rank. So a, d, and e are true. The column space, however, need not be preserved.

Take

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}.$$

Here $B$ comes from $A$ by replacing row 2 with row 2 plus row 1. Then

$$\operatorname{Col}(A) = \operatorname{span}\{(1,0)\}, \qquad \operatorname{Col}(B) = \operatorname{span}\{(1,1)\},$$

so $\text{Basis Coll}(A) \neq \text{Basis Coll}(B)$. Both matrices have rank 1, row space $\operatorname{span}\{(1,0)\}$ and null space $\operatorname{span}\{(0,1)\}$.