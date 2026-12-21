---
id: "alin-notes-materi-ajar-2-2-inverse-matriks-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.2 Inverse Matriks"
paper_slug: "alin-notes-materi-ajar-2-2-inverse-matriks"
question_number: 16
question_label: "Latihan 7: bagian 2"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-2-2-inverse-matriks-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 2_2 Inverse Matriks.pdf (p. 45)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan 7 (lanjutan)

2. Selesaikan spl berikut ini

$$x_1 + 2x_2 + x_3 = 6$$
$$-x_2 + x_3 = 1$$
$$4x_1 + 2x_2 + x_3 = 4$$

Petunjuk:

- Tentukan inverse dari matriks koefisien
- Tentukan solusinya

## Hint

The coefficient matrix is $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}$. Find $A^{-1}$ (for instance with the augmented matrix $(A \mid I)$) and then compute $A^{-1}\mathbf{b}$.

## Solution

The system is $A\mathbf{x} = \mathbf{b}$ with

$$A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 1 \\ 4 & 2 & 1 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix}.$$

Since $\det A = 9 \neq 0$, $A$ is invertible, with

$$A^{-1} = \frac{1}{9}\begin{pmatrix} -3 & 0 & 3 \\ 4 & -3 & -1 \\ 4 & 6 & -1 \end{pmatrix}.$$

Then

$$\mathbf{x} = A^{-1}\mathbf{b} = \frac{1}{9}\begin{pmatrix} -3 & 0 & 3 \\ 4 & -3 & -1 \\ 4 & 6 & -1 \end{pmatrix}\begin{pmatrix} 6 \\ 1 \\ 4 \end{pmatrix} = \frac{1}{9}\begin{pmatrix} -18+0+12 \\ 24-3-4 \\ 24+6-4 \end{pmatrix} = \begin{pmatrix} -\frac{2}{3} \\ \frac{17}{9} \\ \frac{26}{9} \end{pmatrix}.$$

Check the first equation: $-\frac{2}{3} + 2 \cdot \frac{17}{9} + \frac{26}{9} = -\frac{6}{9} + \frac{34}{9} + \frac{26}{9} = \frac{54}{9} = 6$.
