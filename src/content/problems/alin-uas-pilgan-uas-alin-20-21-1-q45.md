---
id: "alin-uas-pilgan-uas-alin-20-21-1-q45"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 45
question_label: "45"
points: 1
language: "id"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\begin{pmatrix} \sin x & \cos x \\ -\sin x & -\cos x \end{pmatrix}$'
  - key: "b"
    text: '$\begin{pmatrix} -\cos x & \cos x \\ \sin x & \sin x \end{pmatrix}$'
  - key: "c"
    text: '$\begin{pmatrix} \sin x & -\sin x \\ -\cos x & \cos x \end{pmatrix}$'
  - key: "d"
    text: '$\begin{pmatrix} \sin x & \cos x \\ -\cos x & \sin x \end{pmatrix}$'
correct_choice:
  - "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-pilgan-uas-alin-20-21-1-q45.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini yang merupakan matriks standard dari transformasi linear isometri adalah...

## Hint

The standard matrix of an isometry must be orthogonal: its columns are orthonormal for every $x$.

## Solution

A linear map is an isometry exactly when its standard matrix $M$ is orthogonal: $M^T M = I$, that is the columns are orthonormal. Checking the four candidates:

- **a:** first column $(\sin x, -\sin x)$ has squared length $2\sin^2 x \neq 1$ in general.
- **b:** first column $(-\cos x, \sin x)$ has length $1$, but the dot product of the two columns is $-\cos^2 x + \sin^2 x = -\cos 2x \neq 0$ in general.
- **c:** the second column is minus the first, so their dot product is $-1 \neq 0$.
- **d:** columns $(\sin x, -\cos x)$ and $(\cos x, \sin x)$ have length $1$ and dot product $\sin x\cos x - \cos x\sin x = 0$. Moreover $\det = \sin^2 x + \cos^2 x = 1$, so it is a rotation matrix.

The answer is **d**.
