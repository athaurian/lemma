---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 3
question_label: "Jumlahan dan pengurangan dua matriks"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Diberikan matriks
$$A = \begin{bmatrix} 10 & 22 \\ 1 & -1 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}, \quad C = \begin{pmatrix} 1 \\ 0 \\ 5 \end{pmatrix}.$$

Tentukan:

1. $\operatorname{trace}(A)$
2. $A + B$
3. $B - A$
4. $A + C$

## Hint

The trace sums the entries on the main diagonal. Addition and subtraction are entrywise and are defined only when the two matrices have the same order, so check every pair of orders before computing.

## Solution

1. $\operatorname{trace}(A) = 10 + (-1) = 9$.
2. $A + B = \begin{bmatrix} 10+2 & 22+1 \\ 1+1 & -1+2 \end{bmatrix} = \begin{bmatrix} 12 & 23 \\ 2 & 1 \end{bmatrix}$.
3. $B - A = \begin{bmatrix} 2-10 & 1-22 \\ 1-1 & 2-(-1) \end{bmatrix} = \begin{bmatrix} -8 & -21 \\ 0 & 3 \end{bmatrix}$.
4. $A + C$ is undefined. $A$ is $2 \times 2$ while $C$ is $3 \times 1$, and entrywise addition requires equal orders.
