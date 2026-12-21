---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 4
question_label: "Latihan 1: Inverse matriks 2x2"
points: null
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 1: Inverse matriks 2x2

$$A = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}$$

Tentukan $A^{-1}$ (jika ada).

## Hint

For $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, the inverse exists exactly when $ad - bc \neq 0$, and then $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$.

## Solution

Here $a = 3$, $b = 1$, $c = 4$, $d = 2$, so

$$ad - bc = 3 \cdot 2 - 1 \cdot 4 = 6 - 4 = 2 \neq 0,$$

so $A^{-1}$ exists and

$$A^{-1} = \frac{1}{2}\begin{pmatrix} 2 & -1 \\ -4 & 3 \end{pmatrix} = \begin{pmatrix} 1 & -\frac{1}{2} \\ -2 & \frac{3}{2} \end{pmatrix}.$$

Check:

$$AA^{-1} = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}\begin{pmatrix} 1 & -\frac{1}{2} \\ -2 & \frac{3}{2} \end{pmatrix} = \begin{pmatrix} 3-2 & -\frac{3}{2}+\frac{3}{2} \\ 4-4 & -2+3 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I.$$
