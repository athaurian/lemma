---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 5
question_label: "Slide 13"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Rank}(A) - \operatorname{Nulitas}(A) = b$'
  - key: "b"
    text: '$\operatorname{Nulitas}(A) + \operatorname{Rank}(A) = a$'
  - key: "c"
    text: '$\operatorname{Rank}(A) - \operatorname{Nulitas}(A) = a$'
  - key: "d"
    text: '$\operatorname{Rank}(A) + \operatorname{Nulitas}(A) = b$'
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini hubungan antara nulitas dan rank matriks A berordo $a \times b$

a. $\operatorname{Rank}(A) - \operatorname{Nulitas}(A) = b$

b. $\operatorname{Nulitas}(A) + \operatorname{Rank}(A) = a$

c. $\operatorname{Rank}(A) - \operatorname{Nulitas}(A) = a$

d. $\operatorname{Rank}(A) + \operatorname{Nulitas}(A) = b$

## Hint

Use the rank-nullity theorem. Which dimension of the matrix enters it, the number of rows or the number of columns?

## Solution

The rank-nullity theorem for an $a \times b$ matrix says

$$\operatorname{Rank}(A) + \operatorname{Nulitas}(A) = b,$$

the number of columns. The rank counts the pivot columns and the nullity counts the free variables, and every column is exactly one or the other. Hence option d.

Options a and c would require the difference of rank and nullity to equal a column or row count, which fails for general matrices. Option b uses the number of rows and is only correct when $a = b$.