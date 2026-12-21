---
id: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Determinan (Materi Ajar 3_1, Jan 2023)"
paper_slug: "alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1"
question_number: 7
question_label: "Contoh 4: menghitung determinan matriks 4x4 dengan kofaktor"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-09-materi-ajar-3-1-determinan-januari-2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/09_Materi Ajar 3_1 Determinan Januari 2023 (1).pdf (p. 21)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 4: menghitung determinan matriks 4x4 dengan kofaktor

Hitung determinan matriks 4x4 berikut:

$$A = \begin{pmatrix} 1 & -1 & 1 & -1 \\ 1 & -1 & 3 & 2 \\ 4 & 2 & 1 & 3 \\ 3 & 1 & 1 & -4 \end{pmatrix}$$

Ekspansi baris 1: $\det(A) = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13} + a_{14}C_{14}$

## Hint

Each cofactor $C_{1j}$ is $(-1)^{1+j}$ times the determinant of the $3 \times 3$ matrix obtained by deleting row 1 and column $j$. Compute the four $3 \times 3$ determinants by Sarrus or a further cofactor expansion.

## Solution

- $C_{11} = +\det\begin{pmatrix} -1 & 3 & 2 \\ 2 & 1 & 3 \\ 1 & 1 & -4 \end{pmatrix} = (-1)(-4-3) - 3(-8-3) + 2(2-1) = 7 + 33 + 2 = 42$
- $C_{12} = -\det\begin{pmatrix} 1 & 3 & 2 \\ 4 & 1 & 3 \\ 3 & 1 & -4 \end{pmatrix} = -\left[1(-4-3) - 3(-16-9) + 2(4-3)\right] = -(-7 + 75 + 2) = -70$
- $C_{13} = +\det\begin{pmatrix} 1 & -1 & 2 \\ 4 & 2 & 3 \\ 3 & 1 & -4 \end{pmatrix} = 1(-8-3) - (-1)(-16-9) + 2(4-6) = -11 - 25 - 4 = -40$
- $C_{14} = -\det\begin{pmatrix} 1 & -1 & 3 \\ 4 & 2 & 1 \\ 3 & 1 & 1 \end{pmatrix} = -\left[1(2-1) - (-1)(4-3) + 3(4-6)\right] = -(1 + 1 - 6) = 4$

Therefore
$$\det(A) = 1 \cdot 42 + (-1)(-70) + 1 \cdot (-40) + (-1) \cdot 4 = 42 + 70 - 40 - 4 = 68.$$

This matches the value printed on the slide.
