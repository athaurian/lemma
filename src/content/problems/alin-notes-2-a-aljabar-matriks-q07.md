---
id: "alin-notes-2-a-aljabar-matriks-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 7
question_label: "Bukti: (A + B)C = AC + BC"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 31)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

Bukti: $(A + B)C = AC + BC$

## Hint

Write both sides entrywise with the definition of matrix multiplication, then distribute the sum inside the summation.

## Solution

Let $A$ and $B$ be $m \times n$ and $C$ be $n \times p$. For every row index $i$ and column index $j$,

$$((A + B)C)_{ij} = \sum_{s=1}^{n} (a_{is} + b_{is}) c_{sj} = \sum_{s=1}^{n} a_{is} c_{sj} + \sum_{s=1}^{n} b_{is} c_{sj} = (AC)_{ij} + (BC)_{ij}.$$

Distributivity of real-number multiplication over addition justifies splitting the sum. The right side is exactly $((AC) + (BC))_{ij}$, and all products have order $m \times p$, so $(A + B)C = AC + BC$.
