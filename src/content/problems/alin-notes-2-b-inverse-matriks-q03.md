---
id: "alin-notes-2-b-inverse-matriks-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 3
question_label: "Latihan 2"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Parts (e) and (f) print the same matrix on the slide."
---

## Problem

Tentukan inverse matriks berikut ini:

a. $\begin{pmatrix} 5 & 1 \\ 1 & 2 \end{pmatrix}$

b. $\begin{pmatrix} 0 & 1 \\ 0 & 2 \end{pmatrix}$

c. $\begin{pmatrix} 0 & 0 \\ 4 & 1 \end{pmatrix}$

d. $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$

e. $\begin{pmatrix} 1 & 2 \\ 10 & 20 \end{pmatrix}$

f. $\begin{pmatrix} 1 & 2 \\ 10 & 20 \end{pmatrix}$

## Hint

For each matrix compute $ad - bc$. The inverse exists only when this value is nonzero.

## Solution

For a $2 \times 2$ matrix, $A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ when $ad - bc \neq 0$.

a. $ad - bc = 5 \cdot 2 - 1 \cdot 1 = 9$, so

$$A^{-1} = \frac{1}{9}\begin{pmatrix} 2 & -1 \\ -1 & 5 \end{pmatrix} = \begin{pmatrix} \frac{2}{9} & -\frac{1}{9} \\ -\frac{1}{9} & \frac{5}{9} \end{pmatrix}.$$

b. $ad - bc = 0 \cdot 2 - 1 \cdot 0 = 0$, so the matrix is singular and has no inverse.

c. $ad - bc = 0 \cdot 1 - 0 \cdot 4 = 0$, so the matrix is singular and has no inverse.

d. $ad - bc = 1 \cdot 1 - 0 \cdot 0 = 1$, and

$$A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I.$$

e. $ad - bc = 1 \cdot 20 - 2 \cdot 10 = 20 - 20 = 0$, so the matrix is singular and has no inverse.

f. This is the same matrix as part (e), with $ad - bc = 0$, so it also has no inverse.