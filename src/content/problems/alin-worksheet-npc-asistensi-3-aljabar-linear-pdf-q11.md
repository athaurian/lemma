---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 11
question_label: "Slide 29"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (p. 29)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The statement is printed text and the proof is a handwritten image on the same slide, read from the page render."
---

## Problem

Buktikan bahwa perkalian matriks dengan skalar ini bersifat distributif:

$$A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 3 \\ 4 & 0 \end{bmatrix}, \quad r = 2$$

$$r(A + B) = rA + rB$$

## Hint

Compute both sides entry by entry. Scalar multiplication acts on every entry, so the left side multiplies each entry of $A + B$ by $r$.

## Solution

First add the matrices:

$$A + B = \begin{bmatrix} 1 + (-1) & 2 + 3 \\ 0 + 4 & 1 + 0 \end{bmatrix} = \begin{bmatrix} 0 & 5 \\ 4 & 1 \end{bmatrix}.$$

Left side, with $r = 2$:

$$r(A + B) = 2 \begin{bmatrix} 0 & 5 \\ 4 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 10 \\ 8 & 2 \end{bmatrix}.$$

Right side:

$$rA + rB = 2\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix} + 2\begin{bmatrix} -1 & 3 \\ 4 & 0 \end{bmatrix} = \begin{bmatrix} 2 & 4 \\ 0 & 2 \end{bmatrix} + \begin{bmatrix} -2 & 6 \\ 8 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 10 \\ 8 & 2 \end{bmatrix}.$$

Both sides are equal. In general, entry $(i,j)$ gives $r(a_{ij} + b_{ij}) = r a_{ij} + r b_{ij}$ by distributivity of the real numbers, so the matrix identity holds for every $r$, $A$, and $B$ of matching order.