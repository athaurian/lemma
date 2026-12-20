---
id: "alin-notes-2-b-inverse-matriks-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 5
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 20)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukan inverse matriks elementer berikut ini:

$$E_{1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

$$E_{2} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$$

$$E_{3} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 5 & 1 \end{pmatrix}$$

Jelaskan cara yang dipergunakan.

## Hint

Each $E$ is the identity after one elementary row operation. Its inverse is the identity after the inverse row operation.

## Solution

An elementary matrix is obtained from $I$ by exactly one elementary row operation, so its inverse is obtained by applying the inverse of that operation to $I$. Multiplying row $i$ by $k$ is undone by multiplying row $i$ by $1/k$, swapping rows $i$ and $j$ is undone by the same swap, and adding $k$ times row $j$ to row $i$ is undone by adding $-k$ times row $j$ to row $i$.

Applying this:

$E_1$ comes from $R_2 \leftarrow 2R_2$, so $E_1^{-1}$ comes from $R_2 \leftarrow \frac{1}{2}R_2$:

$$E_{1}^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \frac{1}{2} & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

$E_2$ comes from $R_2 \leftrightarrow R_3$, and a swap is its own inverse:

$$E_{2}^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix} = E_2.$$

$E_3$ comes from $R_3 \leftarrow 5R_2 + R_3$, so $E_3^{-1}$ comes from $R_3 \leftarrow -5R_2 + R_3$:

$$E_{3}^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -5 & 1 \end{pmatrix}.$$

Direct multiplication confirms $E_i E_i^{-1} = E_i^{-1} E_i = I_3$ for each $i$.