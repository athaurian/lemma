---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 16
question_label: "Contoh 5: menghitung determinan dengan operasi baris elementer"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 52)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The slide says B direduksi while the matrix shown is M."
---

## Problem

Contoh 5: menghitung determinan dengan operasi baris elementer

$$M = \begin{pmatrix} 0 & 4 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}$$

Hitung $\det(M)$ dengan mereduksi $M$ ke matriks identitas melalui operasi baris elementer.

## Hint

Track the two effects: a row swap multiplies the determinant by $-1$, and multiplying a row by $k$ multiplies it by $k$. Starting from $\det(I) = 1$, undo those factors.

## Solution

Reduce $M$ to $I$:
$$M = \begin{pmatrix} 0 & 4 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix} \xrightarrow{R_2 \leftrightarrow R_3} \begin{pmatrix} 0 & 4 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 1 \end{pmatrix} \xrightarrow{R_2 \leftarrow \frac14 R_2} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} = I.$$

This used 2 row swaps and one multiplication of a row by $\frac14$. Since
$$\det(I) = (-1)^2 \cdot \frac14 \cdot \det(M),$$
we get
$$\det(M) = (-1)^2 \cdot \frac{1}{1/4} = 1 \cdot 4 = 4,$$
which matches the slide. As a check, expanding along the first row of $M$ gives $-4 \cdot \det\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = -4 \cdot (-1) = 4$.
