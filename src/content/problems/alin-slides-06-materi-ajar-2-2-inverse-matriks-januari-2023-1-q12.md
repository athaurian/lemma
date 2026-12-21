---
id: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Inverse Matriks (Materi Ajar 2_2, Jan 2023)"
paper_slug: "alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1"
question_number: 12
question_label: "Latihan 5"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-06-materi-ajar-2-2-inverse-matriks-januari-2023-1-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/06_Materi Ajar 2-2_Inverse Matriks Januari 2023 (1).pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan 5

Tentukan invers dari matriks $A$ berikut.

$$A = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}$$

## Hint

Write the augmented matrix $(A \mid I)$ and apply elementary row operations until the left block is the identity. The right block is then $A^{-1}$.

## Solution

$$\left(\begin{array}{cc|cc} 4 & 2 & 1 & 0 \\ 2 & 2 & 0 & 1 \end{array}\right) \xrightarrow{R_1 \leftarrow \frac{1}{4}R_1} \left(\begin{array}{cc|cc} 1 & \frac{1}{2} & \frac{1}{4} & 0 \\ 2 & 2 & 0 & 1 \end{array}\right)$$

$$\xrightarrow{R_2 \leftarrow R_2 - 2R_1} \left(\begin{array}{cc|cc} 1 & \frac{1}{2} & \frac{1}{4} & 0 \\ 0 & 1 & -\frac{1}{2} & 1 \end{array}\right)$$

$$\xrightarrow{R_1 \leftarrow R_1 - \frac{1}{2}R_2} \left(\begin{array}{cc|cc} 1 & 0 & \frac{1}{2} & -\frac{1}{2} \\ 0 & 1 & -\frac{1}{2} & 1 \end{array}\right)$$

The left block is now $I$, so

$$A^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}.$$

Check: $AA^{-1} = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix} = \begin{pmatrix} 2-1 & -2+2 \\ 1-1 & -1+2 \end{pmatrix} = I$.
