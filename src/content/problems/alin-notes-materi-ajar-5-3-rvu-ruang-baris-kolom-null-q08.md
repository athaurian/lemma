---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 8
question_label: "Tentukan ruang baris, ruang Null, ruang kolom A_i"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 15-17)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Three consecutive question slides grouped as one multi-part problem over the shared matrices A_1 to A_4."
  - "Academic year and term are not printed on the slides."
---

## Problem

Untuk matriks-matriks berikut:

$$A_1=\begin{bmatrix}1&0&0\\0&1&0\\0&0&0\end{bmatrix},\qquad A_2=\begin{bmatrix}1&0&0\\0&0&0\\0&1&0\end{bmatrix},\qquad A_3=\begin{bmatrix}1&10&0\\0&1&0\\0&0&0\end{bmatrix},\qquad A_4=\begin{bmatrix}1&0&0\\0&10&0\\0&0&0\end{bmatrix}$$

(a) Tentukan ruang baris $\operatorname{Row}(A_i)$. Apa kesimpulanmu?

(b) Tentukan ruang Null $\operatorname{Null}(A_i)$. Apa kesimpulanmu?

(c) Tentukan ruang kolom $\operatorname{Coll}(A_i)$.

## Hint

Compute each space directly from the rows or columns. For the conclusions, ask which of the three spaces stays the same when a matrix is replaced by a row equivalent one.

## Solution

(a) Row spaces. The rows of every $A_i$ span the $xy$-plane:

- $\operatorname{Row}(A_1)=\operatorname{span}\{(1,0,0),(0,1,0)\}$.
- $\operatorname{Row}(A_2)=\operatorname{span}\{(1,0,0),(0,1,0)\}$.
- $\operatorname{Row}(A_3)=\operatorname{span}\{(1,10,0),(0,1,0)\}=\operatorname{span}\{(1,0,0),(0,1,0)\}$.
- $\operatorname{Row}(A_4)=\operatorname{span}\{(1,0,0),(0,10,0)\}=\operatorname{span}\{(1,0,0),(0,1,0)\}$.

All four row spaces equal $\{(a,b,0): a,b\in\mathbb{R}\}$. Kesimpulan: operasi baris elementer tidak mengubah ruang baris.

(b) Null spaces. Each matrix has two pivot columns and one free variable:

- $\operatorname{Null}(A_1)=\operatorname{span}\{(0,0,1)\}$.
- $\operatorname{Null}(A_2)=\operatorname{span}\{(0,0,1)\}$.
- $\operatorname{Null}(A_3)=\operatorname{span}\{(0,0,1)\}$.
- $\operatorname{Null}(A_4)=\operatorname{span}\{(0,0,1)\}$.

All four null spaces equal the $z$-axis. Kesimpulan: operasi baris elementer tidak mengubah ruang null.

(c) Column spaces.

- $\operatorname{Coll}(A_1)=\operatorname{span}\{(1,0,0),(0,1,0)\}$, the $xy$-plane.
- $\operatorname{Coll}(A_2)=\operatorname{span}\{(1,0,0),(0,0,1)\}$, the $xz$-plane.
- $\operatorname{Coll}(A_3)=\operatorname{span}\{(1,0,0),(10,1,0)\}$, the $xy$-plane.
- $\operatorname{Coll}(A_4)=\operatorname{span}\{(1,0,0),(0,10,0)\}$, the $xy$-plane.

The column space of $A_2$ differs from the others, so operasi baris elementer dapat mengubah ruang kolom.
