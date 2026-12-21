---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 6
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints C12 = -5 and C13 = -4, but for A those cofactors are -20 and 8. The printed values belong to the matrix of Latihan 2, [[3,0,0],[1,2,0],[4,4,5]]. The printed determinant det(A) = 30 is correct."
---

## Problem

Contoh 3:

$$A=\begin{pmatrix}3&0&0\\4&2&0\\4&4&5\end{pmatrix}$$

Ada sebanyak 9 (= 3x3) kofaktor. Tentukan kesembilan kofaktor tersebut, lalu hitung $\det(A)$ dengan ekspansi baris ketiga dan dengan ekspansi kolom ketiga.

## Hint

Compute each cofactor as $(-1)^{i+j}$ times the determinant left after deleting row $i$ and column $j$, then multiply each entry of the chosen row or column by its cofactor and add.

## Solution

The nine cofactors are

$$C_{11}=10,\quad C_{12}=-20,\quad C_{13}=8,$$

$$C_{21}=0,\quad C_{22}=15,\quad C_{23}=-12,$$

$$C_{31}=0,\quad C_{32}=0,\quad C_{33}=6.$$

For instance $C_{12}=-\det\begin{pmatrix}4&0\\4&5\end{pmatrix}=-20$ and $C_{13}=+\det\begin{pmatrix}4&2\\4&4\end{pmatrix}=8$.

Expanding along the third row,

$$\det(A)=a_{31}C_{31}+a_{32}C_{32}+a_{33}C_{33}=4\cdot0+4\cdot0+5\cdot6=30.$$

Expanding along the third column,

$$\det(A)=a_{13}C_{13}+a_{23}C_{23}+a_{33}C_{33}=0\cdot8+0\cdot(-12)+5\cdot6=30.$$

Both expansions agree with the determinant of the triangular matrix, $\det(A)=3\cdot2\cdot5=30$.

The slide prints $C_{12}=-5$ and $C_{13}=-4$, which are the cofactors of the matrix in Latihan 2, $\begin{pmatrix}3&0&0\\1&2&0\\4&4&5\end{pmatrix}$, not of this $A$. Its printed determinant values, $4\cdot0+4\cdot0+5\cdot6=30$ and $5\cdot6=30$, are correct.
