---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 14
question_label: "Latihan 4"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 47)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 4

Hitunglah dengan cepat nilai determinan matriks berikut ini:

$$D=\begin{pmatrix}-19&0&0\\0&0&0\\0&0&18\end{pmatrix},\qquad K=\begin{pmatrix}14&98&0&42\\15&11&0&54\\70&42&0&31\\82&74&0&66\end{pmatrix}$$

$$B=\begin{pmatrix}12&27&56&11\\13&1&23&90\\11&35&11&41\\0&0&0&0\end{pmatrix},\qquad M=\begin{pmatrix}41&10&-14\\41&10&-14\\0&-9&1\end{pmatrix}$$

## Hint

Do not expand. Look for a zero row or column and for repeated rows.

## Solution

- $D$ has a zero second row (and a zero second column), so $\det(D)=0$.
- $K$ has a zero third column, so $\det(K)=0$.
- $B$ has a zero fourth row, so $\det(B)=0$.
- $M$ has two identical rows, the first and the second, so $\det(M)=0$.

