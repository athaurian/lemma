---
id: "alin-notes-2-a-aljabar-matriks-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 5
question_label: "A^2 dan A^3"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-a-aljabar-matriks-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

$$A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$$

$$A^2 = \qquad A^3 = A^1 A^2 =$$

## Hint

$A^2 = AA$ and $A^3 = A A^2$. Multiply row by column.

## Solution

$$A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix}$$

$$A^3 = A A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix} = \begin{pmatrix} 26 & 45 \\ 15 & 26 \end{pmatrix}$$
