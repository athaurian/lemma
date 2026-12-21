---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 16
question_label: "Contoh 5"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 57)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide says \"B direduksi menjadi matriks identitas\", but the matrix is M."
---

## Problem

Contoh 5: menghitung determinan dengan operasi baris elementer

$$M=\begin{pmatrix}0&4&0\\0&0&1\\1&0&0\end{pmatrix}$$

Hitung $\det(M)$ dengan mereduksi $M$ ke matriks identitas melalui operasi baris elementer.

## Hint

Track the two effects: swapping rows changes the sign, and multiplying a row by $k$ multiplies the determinant by $k$. If $M$ becomes $I$, then $1=\det(I)=(-1)^r k_1\cdots k_s\det(M)$.

## Solution

$$M=\begin{pmatrix}0&4&0\\0&0&1\\1&0&0\end{pmatrix}\xrightarrow{R_2\leftrightarrow R_3}\begin{pmatrix}0&4&0\\1&0&0\\0&0&1\end{pmatrix}\xrightarrow{R_1\leftrightarrow R_2}\begin{pmatrix}1&0&0\\0&4&0\\0&0&1\end{pmatrix}\xrightarrow{R_2\leftarrow\frac14 R_2}\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=I.$$

$M$ is reduced to $I$ with $2$ row swaps and one multiplication by $\frac14$, so

$$1=\det(I)=(-1)^2\cdot\frac14\cdot\det(M),$$

hence

$$\det(M)=\frac{1}{\frac14}=4.$$

Check by expanding along the first row: $\det(M)=0\cdot\begin{vmatrix}0&1\\0&0\end{vmatrix}-4\cdot\begin{vmatrix}0&1\\1&0\end{vmatrix}+0\cdot\begin{vmatrix}0&0\\1&0\end{vmatrix}=-4\cdot(-1)=4$.
