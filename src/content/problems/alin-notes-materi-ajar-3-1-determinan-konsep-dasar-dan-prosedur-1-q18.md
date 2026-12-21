---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 18
question_label: "Determinan matriks elementer"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

Determinan matriks elementer

Diberikan $A_1$, $A_2$, $A_3$, hitung determinannya.

$$I=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix},\qquad \det(I)=1$$

$$A_1=\begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix},\qquad A_2=\begin{pmatrix}1&0&0\\0&\frac12&0\\0&0&1\end{pmatrix},\qquad A_3=\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}$$

Masing-masing $A_i$ diperoleh dari $I$ dengan satu operasi baris elementer: $R_1 \leftarrow R_1 + R_2$ menghasilkan $A_1$, $R_2 \leftarrow \frac12 R_2$ menghasilkan $A_2$, dan $R_1 \leftrightarrow R_3$ menghasilkan $A_3$.

## Hint

Compare each matrix with $I$: a triangular matrix with $1$ on the diagonal, a diagonal matrix with one scaled entry, and a swapped pair of rows.

## Solution

- $A_1$ is upper triangular with all diagonal entries $1$, so $\det(A_1)=1$ (adding a multiple of one row to another does not change the determinant of $I$).
- $A_2$ is diagonal with entries $1,\frac12,1$, so $\det(A_2)=1\cdot\frac12\cdot1=\frac12$ (multiplying a row by $\frac12$ multiplies the determinant by $\frac12$).
- $A_3$ is $I$ with rows 1 and 3 swapped, so $\det(A_3)=-\det(I)=-1$.

