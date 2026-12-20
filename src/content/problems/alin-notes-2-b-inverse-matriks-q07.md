---
id: "alin-notes-2-b-inverse-matriks-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 7
question_label: "Latihan 6"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 38)"
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 6

$$A = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}, \qquad (A|I) = \left(\begin{array}{cc|cc} 4 & 2 & 1 & 0 \\ 2 & 2 & 0 & 1 \end{array}\right)$$

Tentukan $A^{-1}$ dengan operasi baris elementer.

## Hint

Reduce the left block of $(A|I)$ to the identity. Whatever the row operations do to the left block, they do to the right block, which ends up as $A^{-1}$.

## Solution

Start from $(A|I)$ and reduce:

$$(A|I) = \left(\begin{array}{cc|cc} 4 & 2 & 1 & 0 \\ 2 & 2 & 0 & 1 \end{array}\right) \xrightarrow{R_1 \leftarrow \frac{1}{4}R_1} \left(\begin{array}{cc|cc} 1 & \frac{1}{2} & \frac{1}{4} & 0 \\ 2 & 2 & 0 & 1 \end{array}\right)$$

$$\xrightarrow{R_2 \leftarrow R_2 - 2R_1} \left(\begin{array}{cc|cc} 1 & \frac{1}{2} & \frac{1}{4} & 0 \\ 0 & 1 & -\frac{1}{2} & 1 \end{array}\right) \xrightarrow{R_1 \leftarrow R_1 - \frac{1}{2}R_2} \left(\begin{array}{cc|cc} 1 & 0 & \frac{1}{2} & -\frac{1}{2} \\ 0 & 1 & -\frac{1}{2} & 1 \end{array}\right)$$

The left block is now $I$, so

$$A^{-1} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}.$$

Check:

$$A A^{-1} = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$