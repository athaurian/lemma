---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 7
question_label: "Latihan 3"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 3

Isilah titik-titik di bawah ini

1. $A$ simetri maka $A + A^T = $ .......
2. $((A^T)^T)^T = $ .......
3. $(ABC)^T = $ .......
4. $((k+a)A)^T = $ .......
5. $(A + B + C)^T = $ .........

## Hint

Use the standard transpose rules, especially $(XY)^T = Y^T X^T$ and $(X+Y)^T = X^T + Y^T$.

## Solution

1. $2A$, because $A = A^T$ for a symmetric matrix, so $A + A^T = A + A = 2A$.
2. $A^T$, because $(A^T)^T = A$ and then $A^T = A^T$.
3. $C^T B^T A^T$, applying $(XY)^T = Y^T X^T$ twice.
4. $(k+a)A^T$, because $(cA)^T = cA^T$ with $c = k+a$.
5. $A^T + B^T + C^T$, because transpose distributes over a sum.
