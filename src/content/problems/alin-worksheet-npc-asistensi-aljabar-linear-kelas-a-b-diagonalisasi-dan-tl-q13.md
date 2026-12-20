---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl-q13"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (Diagonalisasi dan TL)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-diagonalisasi-dan-tl"
question_number: 13
question_label: "13"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (Diagonalisasi dan TL).pdf (p. 31-32)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan apakah $g(a,b,c,d) = (a^2, d)$ adalah transformasi linear

## Hint

Test homogeneity with a scalar other than $0$ or $1$, or test additivity with two vectors whose first coordinates are both nonzero.

## Solution

No, $g$ is not a linear transformation.

A scalar counterexample is enough. Take $u = (1,0,0,0)$ and $k = 2$. Then
$$g(ku) = g(2,0,0,0) = (4,0), \qquad kg(u) = 2(1,0) = (2,0),$$
so $g(ku) \neq kg(u)$.

The general computation shows the same failure. For $u = (a_1,b_1,c_1,d_1)$ and $v = (a_2,b_2,c_2,d_2)$,
$$g(u + v) = \bigl((a_1 + a_2)^2, d_1 + d_2\bigr),$$
while
$$g(u) + g(v) = (a_1^2 + a_2^2, d_1 + d_2).$$
The first components differ by $2a_1a_2$, so additivity fails whenever $a_1a_2 \neq 0$. The square in the first component is what breaks linearity.