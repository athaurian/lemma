---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 4
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 18)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 2: Minor dan kofaktor

Minor $M_{ij}$ adalah determinan matriks $A$ setelah dihapus baris ke-$i$ kolom ke-$j$. Kofaktor $C_{ij}$ adalah $(-1)^{i+j}M_{ij}$.

$$A=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix}$$

Tentukan $M_{13}$, $C_{13}$, $M_{21}$, dan $C_{21}$.

## Hint

Delete row $i$ and column $j$, take the determinant of what remains to get $M_{ij}$, then attach the sign $(-1)^{i+j}$.

## Solution

For $M_{13}$ delete row 1 and column 3, leaving $\begin{pmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{pmatrix}$:

$$M_{13}=\det\begin{pmatrix}a_{21}&a_{22}\\a_{31}&a_{32}\end{pmatrix}=a_{21}a_{32}-a_{22}a_{31},\qquad C_{13}=(-1)^{1+3}M_{13}=M_{13}.$$

For $M_{21}$ delete row 2 and column 1, leaving $\begin{pmatrix}a_{12}&a_{13}\\a_{32}&a_{33}\end{pmatrix}$:

$$M_{21}=\det\begin{pmatrix}a_{12}&a_{13}\\a_{32}&a_{33}\end{pmatrix}=a_{12}a_{33}-a_{13}a_{32},\qquad C_{21}=(-1)^{2+1}M_{21}=-M_{21}.$$
