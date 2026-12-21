---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 12
question_label: "Contoh"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh: $AB = AC$, tetapi $B \ne C$.

$$A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix}.$$

Tunjukkan bahwa $AB = AC$ tetapi $B \ne C$.

## Hint

Compute both products entrywise, then compare $B$ and $C$ entry by entry.

## Solution

$$AB = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O,$$
$$AC = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O.$$
Hence $AB = AC$. However $B \ne C$, for example the $(2,1)$ entry is $4$ in $B$ and $10$ in $C$. The cancellation law fails because $A$ is not invertible.
