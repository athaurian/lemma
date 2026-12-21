---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 10
question_label: "Contoh 6: matriks elementer"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Contoh 6: matriks elementer

$$I = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

$$R_2 \leftarrow 4R_2: \qquad E_1 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

$$R_3 \leftrightarrow R_2: \qquad E_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}$$

$$R_1 \leftarrow 4R_2 + R_1: \qquad E_3 = \begin{pmatrix} 1 & 4 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

$E_1, E_2, E_3$ dapat diperoleh dari $I$ dengan satu kali operasi baris elementer.

## Hint

Compare each $E_i$ with $I_3$ and identify the single row that changed, or the single pair of rows that exchanged.

## Solution

- $E_1$ is $I_3$ with row 2 multiplied by 4.
- $E_2$ is $I_3$ with rows 2 and 3 interchanged.
- $E_3$ is $I_3$ with row 1 replaced by row 1 plus 4 times row 2.

Each matrix is obtained from $I_3$ by exactly one elementary row operation, so all three are elementary matrices.
