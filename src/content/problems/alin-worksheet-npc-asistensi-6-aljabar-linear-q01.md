---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 1
question_label: "Slide 2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "3"
  - key: "b"
    text: "0"
  - key: "c"
    text: "2"
  - key: "d"
    text: "1"
correct_choice: "a"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

A adalah matriks berordo $6 \times 3$, maka rank terbesar yang mungkin adalah

a. 3

b. 0

c. 2

d. 1

## Hint

A matrix with $m$ rows and $n$ columns has at most one pivot per row and per column, so its rank cannot exceed $\min(m,n)$. Ask whether that bound can be attained.

## Solution

Each leading 1 in a row echelon form of $A$ lies in a different row and in a different column, so

$$\operatorname{rank}(A) \le \min(6, 3) = 3.$$

The bound is attained, for example by

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix},$$

which has three pivots, so its rank is 3. Therefore the largest possible rank is 3, option a.