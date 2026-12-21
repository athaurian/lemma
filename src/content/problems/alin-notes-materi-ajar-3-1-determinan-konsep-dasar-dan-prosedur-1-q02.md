---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 2
question_label: "Latihan 1"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 1: Menghitung determinan

Marilah kita menghitung determinan matriks berikut ini

$$A=\begin{pmatrix}3&1\\4&-2\end{pmatrix},\qquad B=\begin{pmatrix}1&2\\2&4\end{pmatrix},\qquad C=\begin{pmatrix}2&1&3\\3&1&2\end{pmatrix}$$

$$D=\begin{pmatrix}3&2&2\\1&2&3\\4&4&5\end{pmatrix},\qquad E=\begin{pmatrix}1&5&0\\2&4&-1\\20&40&-10\end{pmatrix}$$

## Hint

For a $2\times2$ matrix use $ad-bc$, for a $3\times3$ matrix use Sarrus, and check first that the matrix is square. Look for proportional rows before computing.

## Solution

$A$: $\det(A)=3\cdot(-2)-1\cdot4=-6-4=-10$.

$B$: $\det(B)=1\cdot4-2\cdot2=4-4=0$. The second row is twice the first.

$C$: $C$ is $2\times3$, not square, so $\det(C)$ is not defined.

$D$: by Sarrus,

$$\det(D)=3\cdot2\cdot5+2\cdot3\cdot4+2\cdot1\cdot4-(2\cdot2\cdot4+3\cdot3\cdot4+2\cdot1\cdot5)=30+24+8-(16+36+10)=62-62=0.$$

$E$: the third row is $10$ times the second row, $(20,40,-10)=10\,(2,4,-1)$, so $\det(E)=0$. Expanding confirms it: $\det(E)=1(4\cdot(-10)-(-1)\cdot40)-5(2\cdot(-10)-(-1)\cdot20)+0=0$.

Answer key printed on the slide: $\det(A)=-10$, $\det(B)=0$, $\det(C)$ tidak didefinisikan, $\det(D)=0$, $\det(E)=0$.
