---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q12"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 12
question_label: "Slide 30"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (p. 30)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The statement is printed text and the proof is a handwritten image on the same slide, read from the page render."
---

## Problem

Buktikan bahwa $(A+B)C=AC+BC$ dengan:

$$A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

## Hint

Compute both products and compare them entry by entry. The $(i,j)$ entry of $(A+B)C$ is $\sum_k (a_{ik} + b_{ik})c_{kj}$.

## Solution

Add the matrices:

$$A + B = \begin{bmatrix} 1 & 1 \\ 3 & 1 \end{bmatrix}.$$

Left side:

$$(A + B)C = \begin{bmatrix} 1 & 1 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = \begin{bmatrix} 1 + 3 & 2 + 4 \\ 3 + 3 & 6 + 4 \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ 6 & 10 \end{bmatrix}.$$

Right side:

$$AC = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 5 & 8 \end{bmatrix}, \qquad BC = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = \begin{bmatrix} 3 & 4 \\ 1 & 2 \end{bmatrix},$$

so

$$AC + BC = \begin{bmatrix} 1 & 2 \\ 5 & 8 \end{bmatrix} + \begin{bmatrix} 3 & 4 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 4 & 6 \\ 6 & 10 \end{bmatrix}.$$

Both sides are equal. In general, entry $(i,j)$ is $\sum_k (a_{ik} + b_{ik})c_{kj} = \sum_k a_{ik}c_{kj} + \sum_k b_{ik}c_{kj}$, so the identity holds for all matrices of compatible orders.