---
id: "alin-notes-2-b-inverse-matriks-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 9
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 47)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaikan spl berikut ini

$$\begin{aligned} x_{1} + 2x_{2} + x_{3} &= 6 \\ -x_{2} + x_{3} &= 1 \\ 4x_{1} + 2x_{2} + x_{3} &= 4 \end{aligned}$$

$$\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}\begin{pmatrix} x_{1} \\ x_{2} \\ x_{3} \end{pmatrix} = \begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}$$

Petunjuk:

- Tentukan inverse dari matriks koefisien
- Tentukan solusinya: $\mathbf{x} = A^{-1} \mathbf{b}$

## Hint

Form $(A|I)$, reduce the left block to $I$ to obtain $A^{-1}$, then compute $\mathbf{x} = A^{-1}\mathbf{b}$.

## Solution

Let

$$A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}.$$

Reduce $(A|I)$:

$$\left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & -1 & 1 & 0 & 1 & 0 \\ 4 & 2 & 1 & 0 & 0 & 1 \end{array}\right) \xrightarrow{R_3 \leftarrow R_3 - 4R_1} \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & -1 & 1 & 0 & 1 & 0 \\ 0 & -6 & -3 & -4 & 0 & 1 \end{array}\right)$$

$$\xrightarrow{R_2 \leftarrow -R_2} \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & -1 & 0 & -1 & 0 \\ 0 & -6 & -3 & -4 & 0 & 1 \end{array}\right) \xrightarrow{R_3 \leftarrow R_3 + 6R_2} \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & -1 & 0 & -1 & 0 \\ 0 & 0 & -9 & -4 & -6 & 1 \end{array}\right)$$

$$\xrightarrow{R_3 \leftarrow -\frac{1}{9}R_3} \left(\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & -1 & 0 & -1 & 0 \\ 0 & 0 & 1 & \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{array}\right) \xrightarrow{R_1 \leftarrow R_1 - R_3} \left(\begin{array}{ccc|ccc} 1 & 2 & 0 & \frac{5}{9} & -\frac{2}{3} & \frac{1}{9} \\ 0 & 1 & -1 & 0 & -1 & 0 \\ 0 & 0 & 1 & \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{array}\right)$$

$$\xrightarrow{R_1 \leftarrow R_1 - 2R_2} \left(\begin{array}{ccc|ccc} 1 & 0 & 2 & \frac{5}{9} & \frac{4}{3} & \frac{1}{9} \\ 0 & 1 & -1 & 0 & -1 & 0 \\ 0 & 0 & 1 & \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{array}\right) \xrightarrow{R_2 \leftarrow R_2 + R_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 2 & \frac{5}{9} & \frac{4}{3} & \frac{1}{9} \\ 0 & 1 & 0 & \frac{4}{9} & -\frac{1}{3} & -\frac{1}{9} \\ 0 & 0 & 1 & \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{array}\right)$$

$$\xrightarrow{R_1 \leftarrow R_1 - 2R_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & -\frac{1}{3} & 0 & \frac{1}{3} \\ 0 & 1 & 0 & \frac{4}{9} & -\frac{1}{3} & -\frac{1}{9} \\ 0 & 0 & 1 & \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{array}\right)$$

So

$$A^{-1} = \begin{pmatrix} -\frac{1}{3} & 0 & \frac{1}{3} \\ \frac{4}{9} & -\frac{1}{3} & -\frac{1}{9} \\ \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{pmatrix}.$$

Then

$$\mathbf{x} = A^{-1}\mathbf{b} = \begin{pmatrix} -\frac{1}{3} & 0 & \frac{1}{3} \\ \frac{4}{9} & -\frac{1}{3} & -\frac{1}{9} \\ \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{pmatrix}\begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix} = \begin{pmatrix} -2 + 0 + \frac{4}{3} \\ \frac{8}{3} - \frac{1}{3} - \frac{4}{9} \\ \frac{8}{3} + \frac{2}{3} - \frac{4}{9} \end{pmatrix} = \begin{pmatrix} -\frac{2}{3} \\ \frac{17}{9} \\ \frac{26}{9} \end{pmatrix}.$$

Check in the first equation: $-\frac{2}{3} + 2\left(\frac{17}{9}\right) + \frac{26}{9} = -\frac{6}{9} + \frac{34}{9} + \frac{26}{9} = \frac{54}{9} = 6$.