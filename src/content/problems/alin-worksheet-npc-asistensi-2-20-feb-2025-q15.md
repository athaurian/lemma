---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q15"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 15
question_label: "Slide 33"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-2-20-feb-2025-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 33)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan 5 matriks dengan ukuran sebagai berikut.
$$A: 4 \times 5, \quad B: 4 \times 5, \quad C: 5 \times 2, \quad D: 4 \times 2, \quad E: 5 \times 4$$
Operasi mana saja kah yang tidak terdefinisi?

- $BA$
- $E(A+B)$
- $AE+B$
- $E^T A$
- $(A^T + E)D$

## Hint

For a product $MN$, the number of columns of $M$ must equal the number of rows of $N$. For a sum, the two matrices must have identical sizes.

## Solution

Write each size as (rows $\times$ columns): $A = 4 \times 5$, $B = 4 \times 5$, $C = 5 \times 2$, $D = 4 \times 2$, $E = 5 \times 4$.

- $BA$: $B$ is $4 \times 5$ and $A$ is $4 \times 5$. The inner sizes $5$ and $4$ differ, so $BA$ is not defined.
- $E(A+B)$: $A + B$ is $4 \times 5$, and $E$ is $5 \times 4$. The product is $5 \times 5$, defined.
- $AE+B$: $AE$ is $4 \times 4$, while $B$ is $4 \times 5$. The sizes differ, so the sum is not defined.
- $E^T A$: $E^T$ is $4 \times 5$ and $A$ is $4 \times 5$. The inner sizes $5$ and $4$ differ, so $E^T A$ is not defined.
- $(A^T + E)D$: $A^T$ is $5 \times 4$ and $E$ is $5 \times 4$, so the sum is $5 \times 4$. Multiplying by $D$ ($4 \times 2$) gives $5 \times 2$, defined.

So the undefined operations are $BA$, $AE+B$, and $E^T A$.