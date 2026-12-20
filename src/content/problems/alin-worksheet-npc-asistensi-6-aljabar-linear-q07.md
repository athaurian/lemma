---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 7
question_label: "Slide 17"
points: null
language: "en"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

is this true or false

If is a square matrix and SLE has exactly one solution, then row (A) = coll (A)

## Hint

A square system with exactly one solution has an invertible coefficient matrix. What are the row space and the column space of an invertible matrix?

## Solution

True. Suppose $A$ is $n \times n$ and the system $Ax = b$ has exactly one solution. If $A$ were singular, elimination would give either no solution or an infinite solution set, so $A$ must be invertible. Then $\operatorname{rank}(A) = n$, and both the row space and the column space are all of $\mathbb{R}^n$. Hence

$$\operatorname{row}(A) = \mathbb{R}^n = \operatorname{coll}(A).$$

The converse is not automatic, but the implication asked about is valid.