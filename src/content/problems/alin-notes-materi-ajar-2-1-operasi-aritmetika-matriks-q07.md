---
id: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.1 Operasi Aritmetika Matriks"
paper_slug: "alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks"
question_number: 7
question_label: "Contoh 10: AB dan BA"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-1-operasi-aritmetika-matriks-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_1 Operasi Aritmetika Matriks.pdf (p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan matriks $A$ dan $B$. Tentukan $AB$ dan $BA$.

$$A = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 & 1 \\ 3 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$$

## Hint

For $AB$, multiply row $i$ of $A$ with column $j$ of $B$. Before multiplying, compare the number of columns of the left factor with the number of rows of the right factor.

## Solution

$A$ is $2 \times 3$ and $B$ is $3 \times 3$, so $AB$ is $2 \times 3$:

$$AB = \begin{pmatrix} 1 \cdot 1 + 0 \cdot 3 + 0 \cdot 0 & 1 \cdot 2 + 0 \cdot 1 + 0 \cdot 0 & 1 \cdot 1 + 0 \cdot 2 + 0 \cdot 1 \\ 2 \cdot 1 + 1 \cdot 3 + 2 \cdot 0 & 2 \cdot 2 + 1 \cdot 1 + 2 \cdot 0 & 2 \cdot 1 + 1 \cdot 2 + 2 \cdot 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 & 1 \\ 5 & 5 & 6 \end{pmatrix}$$

$BA$ is not defined. $B$ has $3$ columns but $A$ has only $2$ rows, and a product exists only when those two numbers are equal. The slide marks this case with the note "BA tidak terdefinisi".
