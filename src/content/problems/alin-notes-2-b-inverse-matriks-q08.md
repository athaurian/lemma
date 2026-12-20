---
id: "alin-notes-2-b-inverse-matriks-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.b Inverse Matriks"
paper_slug: "alin-notes-2-b-inverse-matriks"
question_number: 8
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-2-b-inverse-matriks-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.b Inverse Matriks.pdf (p. 46)"
rubric_files: []
has_diagram: false
---

## Problem

Selesaiakn SPL:

$$\begin{aligned} 4a + 2b &= 18 \\ 2a + 2b &= 14 \end{aligned}$$

$$\begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} 18 \\ 14 \end{pmatrix}$$

## Hint

Write the system as $A\mathbf{x} = \mathbf{b}$ and multiply both sides by $A^{-1}$.

## Solution

The coefficient matrix is

$$A = \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix}, \qquad \mathbf{x} = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 18 \\ 14 \end{pmatrix}.$$

Since $ad - bc = 4 \cdot 2 - 2 \cdot 2 = 4 \neq 0$, $A$ is invertible and

$$A^{-1} = \frac{1}{4}\begin{pmatrix} 2 & -2 \\ -2 & 4 \end{pmatrix} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}.$$

Then

$$\mathbf{x} = A^{-1}\mathbf{b} = \begin{pmatrix} \frac{1}{2} & -\frac{1}{2} \\ -\frac{1}{2} & 1 \end{pmatrix}\begin{pmatrix} 18 \\ 14 \end{pmatrix} = \begin{pmatrix} 9 - 7 \\ -9 + 14 \end{pmatrix} = \begin{pmatrix} 2 \\ 5 \end{pmatrix}.$$

So $a = 2$ and $b = 5$.

Check in the first equation: $4(2) + 2(5) = 8 + 10 = 18$. In the second: $2(2) + 2(5) = 4 + 10 = 14$.