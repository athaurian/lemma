---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q17"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 17
question_label: "Slide 37"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 37)"
rubric_files: []
has_diagram: false
---

## Problem

T/F Setiap matriks elementer memiliki invers dan inversnya merupakan matriks elementer juga.

## Hint

An elementary matrix is the identity after one row operation. Undo that operation.

## Solution

Benar (True). An elementary matrix $E$ is obtained by applying one elementary row operation to $I$. Every elementary row operation has an inverse operation of the same type:

- Multiplying row $i$ by $k \neq 0$ is undone by multiplying row $i$ by $1/k$.
- Swapping rows $i$ and $j$ is undone by swapping them again.
- Adding $k$ times row $j$ to row $i$ is undone by subtracting $k$ times row $j$ from row $i$.

Applying the inverse operation to $E$ returns $I$, so $E$ is invertible, and the inverse operation applied to $I$ shows that $E^{-1}$ is itself an elementary matrix.