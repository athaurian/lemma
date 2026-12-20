---
id: "alin-worksheet-npc-asistensi-6-aljabar-linear-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 6 Aljabar Linear (30 Oktober 2025)"
paper_slug: "alin-worksheet-npc-asistensi-6-aljabar-linear"
question_number: 8
question_label: "Slide 19"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$\operatorname{Nullity}(A) = 6$'
  - key: "2"
    text: '$\operatorname{Nullity}(A) \ge 3$'
  - key: "3"
    text: '$\operatorname{Nullity}(A) < 3$'
  - key: "4"
    text: '$\operatorname{Nullity}(A) = 4$'
correct_choice: "2"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 6 Aljabar Linear.pdf (p. 19)"
rubric_files: []
has_diagram: false
---

## Problem

Jika ukuran matriks A adalah $4 \times 7$, maka pernyataan yang selalu benar adalah …

1. $\operatorname{Nullity}(A)=6$

2. $\operatorname{Nullity}(A)\ge3$

3. $\operatorname{Nullity}(A)<3$

4. $\operatorname{Nullity}(A)=4$

## Hint

Rank-nullity gives $\operatorname{Nullity}(A) = 7 - \operatorname{Rank}(A)$. How large can the rank of a $4 \times 7$ matrix be?

## Solution

For a $4 \times 7$ matrix, the rank is at most the number of rows and at most the number of columns:

$$\operatorname{Rank}(A) \le \min(4, 7) = 4.$$

By rank-nullity,

$$\operatorname{Nullity}(A) = 7 - \operatorname{Rank}(A) \ge 7 - 4 = 3.$$

So option 2 is always true. The others are not: if $\operatorname{Rank}(A) = 4$ then $\operatorname{Nullity}(A) = 3$, which rules out options 1 and 4, and option 3 contradicts the inequality. If $\operatorname{Rank}(A) = 1$ then $\operatorname{Nullity}(A) = 6$, and if $\operatorname{Rank}(A) = 3$ then $\operatorname{Nullity}(A) = 4$, so those values are possible but not forced.