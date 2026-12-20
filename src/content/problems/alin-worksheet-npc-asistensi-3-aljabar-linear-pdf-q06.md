---
id: "alin-worksheet-npc-asistensi-3-aljabar-linear-pdf-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 3 Aljabar Linear (17 September 2025)"
paper_slug: "alin-worksheet-npc-asistensi-3-aljabar-linear"
question_number: 6
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 3 Aljabar Linear.pdf.pdf (pp. 12-13)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The answer slide on page 13 expands an upper-triangular matrix [[a, d, e], [0, b, f], [0, 0, c]] even though the statement says 'matriks segitiga bawah'. The conclusion a.b.c is the same for both orientations and the solution here proves the lower-triangular case as stated."
---

## Problem

Buktikan bahwa matriks segitiga bawah 3x3 pasti akan memiliki determinan dari hasil perkalian diagonal utamanya.

## Hint

Expand the determinant along a row or column that contains as many zeros as possible, then repeat on the smaller determinant that remains.

## Solution

Write the lower-triangular matrix as

$$L = \begin{bmatrix} a & 0 & 0 \\ d & b & 0 \\ e & f & c \end{bmatrix}.$$

Expand $\det(L)$ along the first row:

$$\det(L) = a \begin{vmatrix} b & 0 \\ f & c \end{vmatrix} - 0 \begin{vmatrix} d & 0 \\ e & c \end{vmatrix} + 0 \begin{vmatrix} d & b \\ e & f \end{vmatrix}.$$

The last two cofactors are multiplied by zero, and the remaining $2 \times 2$ determinant is $bc - 0 \cdot f = bc$. Hence

$$\det(L) = a \cdot b \cdot c,$$

the product of the diagonal entries.

The same argument works for any triangular matrix: expand along the first row of a lower-triangular matrix (or the first column), and the only surviving term is the diagonal entry times the determinant of a smaller triangular matrix. Induction down the diagonal gives the product of all diagonal entries.