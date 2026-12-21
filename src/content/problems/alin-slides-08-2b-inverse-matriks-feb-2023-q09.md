---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 9
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 47)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan. Selesaikan spl berikut ini:
$$\begin{aligned} x_1 + 2x_2 + x_3 &= 6 \\ -x_2 + x_3 &= 1 \\ 4x_1 + 2x_2 + x_3 &= 4 \end{aligned}$$

Petunjuk:
- Tentukan inverse dari matriks koefisien.
- Tentukan solusinya: $x = A^{-1}b$.

## Hint

Assemble the coefficient matrix $A$ and the constant vector $b$, compute $A^{-1}$ by Gauss-Jordan elimination on $[A \mid I]$, then multiply $A^{-1}$ by $b$.

## Solution

The coefficient matrix and constant vector are
$$A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}, \qquad b = \begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}.$$

Expanding along the first column,
$$\det(A) = 1\begin{vmatrix} -1 & 1 \\ 2 & 1 \end{vmatrix} - 0 + 4\begin{vmatrix} 2 & 1 \\ -1 & 1 \end{vmatrix} = 1(-1 - 2) + 4(2 + 1) = -3 + 12 = 9 \neq 0,$$
so $A$ is invertible.

Reducing $[A \mid I]$ gives
$$A^{-1} = \begin{pmatrix} -\frac{1}{3} & 0 & \frac{1}{3} \\ \frac{4}{9} & -\frac{1}{3} & -\frac{1}{9} \\ \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{pmatrix}.$$

Therefore
$$x = A^{-1}b = \begin{pmatrix} -\frac{1}{3} & 0 & \frac{1}{3} \\ \frac{4}{9} & -\frac{1}{3} & -\frac{1}{9} \\ \frac{4}{9} & \frac{2}{3} & -\frac{1}{9} \end{pmatrix}\begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix} = \begin{pmatrix} -2 + 0 + \frac{4}{3} \\ \frac{24}{9} - \frac{1}{3} - \frac{4}{9} \\ \frac{24}{9} + \frac{2}{3} - \frac{4}{9} \end{pmatrix} = \begin{pmatrix} -\frac{2}{3} \\ \frac{17}{9} \\ \frac{26}{9} \end{pmatrix}.$$

So $x_1 = -\frac{2}{3}$, $x_2 = \frac{17}{9}$, $x_3 = \frac{26}{9}$. Check in the second equation: $-x_2 + x_3 = -\frac{17}{9} + \frac{26}{9} = 1$.
