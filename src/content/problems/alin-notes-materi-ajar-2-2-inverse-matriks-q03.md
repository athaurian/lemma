---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 3
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-2-inverse-matriks-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "PDF page 11 prints B^{-1} with 1 in position (1,3). The correct value is 0, since B B^{-1} must equal I."
---

## Problem

Contoh 2:

$B$ adalah inverse dari matriks $A$, jika $AB = BA = I$ matriks identitas, ditulis $B = A^{-1}$

$$A = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}, \qquad A^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}$$

$$B = \begin{pmatrix} 4 & 2 & 1 \\ 2 & 2 & 1 \\ 3 & 3 & 1 \end{pmatrix}, \qquad B^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} & 1 \\ -\frac{1}{2} & -\frac{1}{2} & 1 \\ 0 & 3 & -2 \end{pmatrix}$$

$$AA^{-1} = A^{-1}A = I \qquad BB^{-1} = B^{-1}B = I$$

## Hint

Multiply each matrix by its claimed inverse and check the entries of the product. For the $3 \times 3$ case, one entry of the printed inverse may be worth rechecking.

## Solution

For $A$:

$$AA^{-1} = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix} = \begin{pmatrix} 2-1 & -2+2 \\ 1-1 & -1+2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I$$

$$A^{-1}A = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}\begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix} = \begin{pmatrix} 2-1 & 1-1 \\ -2+2 & -1+2 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I$$

For $B$, the correct inverse is

$$B^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} & 0 \\ -\frac{1}{2} & -\frac{1}{2} & 1 \\ 0 & 3 & -2 \end{pmatrix},$$

because

$$BB^{-1} = \begin{pmatrix} 4 & 2 & 1 \\ 2 & 2 & 1 \\ 3 & 3 & 1 \end{pmatrix}\begin{pmatrix} \frac{1}{2} & -\frac{1}{2} & 0 \\ -\frac{1}{2} & -\frac{1}{2} & 1 \\ 0 & 3 & -2 \end{pmatrix} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = I$$

and $B^{-1}B = I$ as well. The source prints $1$ in position $(1,3)$ of $B^{-1}$. With that entry, the first row of $BB^{-1}$ becomes $(1, 0, 4)$, so the printed matrix is not the inverse. The $(1,3)$ entry must be $0$.
