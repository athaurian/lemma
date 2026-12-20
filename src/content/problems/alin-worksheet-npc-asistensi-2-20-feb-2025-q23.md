---
id: "alin-worksheet-npc-asistensi-2-20-feb-2025-q23"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-2 Aljabar Linear (20 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-2-20-feb-2025"
question_number: 23
question_label: "Slide 46"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-2 (20 Feb 2025).pptx (slide 46)"
rubric_files: []
has_diagram: false
---

## Problem

Invers dari matriks elementer di bawah ini adalah...
$$E = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

## Hint

Identify which row operation turns $I_4$ into $E$, then undo it.

## Solution

The matrix $E$ is obtained from $I_4$ by swapping rows 3 and 4. This operation is its own inverse, since swapping the same two rows again returns $I_4$. Therefore $E^2 = I_4$ and
$$E^{-1} = E = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}.$$