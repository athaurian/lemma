---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 7
question_label: "Contoh 4"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 25)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the minor of C14 with last row 3 1 -4, but deleting row 1 and column 4 from A leaves 3 1 1. The printed value C14 = 4 is correct."
---

## Problem

Contoh 4: menghitung determinan matriks 4x4 dengan kofaktor

Hitung determinan matriks 4x4 berikut:

$$A=\begin{pmatrix}1&-1&1&-1\\1&-1&3&2\\4&2&1&3\\3&1&1&-4\end{pmatrix}$$

Ekspansi baris 1: $\det(A)=a_{11}C_{11}+a_{12}C_{12}+a_{13}C_{13}+a_{14}C_{14}$

## Hint

Each $C_{1j}$ is $(-1)^{1+j}$ times the determinant of the $3\times3$ matrix left after deleting row 1 and column $j$. Only four $3\times3$ determinants are needed for the first-row expansion.

## Solution

The four first-row cofactors are $3\times3$ determinants with alternating signs:

$$C_{11}=+\begin{vmatrix}-1&3&2\\2&1&3\\1&1&-4\end{vmatrix}=(-1)(-4-3)-3(-8-3)+2(2-1)=42,$$

$$C_{12}=-\begin{vmatrix}1&3&2\\4&1&3\\3&1&-4\end{vmatrix}=-\bigl(1(-4-3)-3(-16-9)+2(4-3)\bigr)=-70,$$

$$C_{13}=+\begin{vmatrix}1&-1&2\\4&2&3\\3&1&-4\end{vmatrix}=-40,$$

$$C_{14}=-\begin{vmatrix}1&-1&3\\4&2&1\\3&1&1\end{vmatrix}=-\bigl(1(2-1)+1(4-3)+3(4-6)\bigr)=4.$$

Therefore

$$\det(A)=1\cdot42+(-1)\cdot(-70)+1\cdot(-40)+(-1)\cdot4=42+70-40-4=68.$$

The slide prints the same cofactors and $\det(A)=68$. Its printed minor for $C_{14}$ shows last row $3\ 1\ -4$, but deleting row 1 and column 4 leaves the last row $3\ 1\ 1$. The printed value $4$ is correct for the right minor.
