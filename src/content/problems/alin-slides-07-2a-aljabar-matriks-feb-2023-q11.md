---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 11
question_label: "Contoh"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh: $AB = O$, bisa jadi $A \ne O$ dan $B \ne O$.

$$A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}.$$

Hitung $AB$ dan tunjukkan bahwa $A \ne O$ dan $B \ne O$.

## Hint

Compute the product entrywise, then compare each factor with the zero matrix entry by entry.

## Solution

$$AB = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O.$$
Neither factor is zero. $A \ne O$ because its $(1,1)$ entry is $2$, and $B \ne O$ because its $(2,2)$ entry is $5$.
