---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 10
question_label: "Contoh"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The two panels of the slide use different B matrices, so the printed comparison does not use one fixed pair (A, B)."
---

## Problem

Contoh: pada umumnya $AB \ne BA$.

Panel pertama:
$$A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}, \quad AB = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O.$$

Panel kedua:
$$B = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix}, \quad A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}, \quad BA = D = \begin{bmatrix} 0 & 0 \\ 22 & 0 \end{bmatrix}.$$

## Hint

Compute each product on its own. Entry $(i,j)$ of a product is the dot product of row $i$ of the left factor with column $j$ of the right factor.

## Solution

For the first panel,
$$AB = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O.$$
For the second panel,
$$BA = \begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 22 & 0 \end{bmatrix} = D.$$
The slide concludes $AB \ne BA$. Keeping the first panel's single pair $A = \begin{bmatrix} 2 & 0 \\ 1 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 4 & 5 \end{bmatrix}$ already shows this, since
$$BA = \begin{bmatrix} 0 & 0 \\ 13 & 0 \end{bmatrix} \ne O = AB.$$
The second panel prints a different $B$, namely $\begin{bmatrix} 0 & 0 \\ 10 & 2 \end{bmatrix}$, so its $D$ is not the product $BA$ for the first panel's pair.
