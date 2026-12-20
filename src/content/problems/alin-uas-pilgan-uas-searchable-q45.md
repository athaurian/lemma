---
id: 'alin-uas-pilgan-uas-searchable-q45'
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-searchable"
question_number: 45
question_label: "45"
points: 1
language: "id"
topics:
  - 'linear-transformations'
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$\begin{pmatrix} \sin x & \cos x \\ -\sin x & -\cos x \end{pmatrix}$'
  - key: 'b'
    text: '$\begin{pmatrix} -\cos x & \cos x \\ \sin x & \sin x \end{pmatrix}$'
  - key: 'c'
    text: '$\begin{pmatrix} \sin x & -\sin x \\ -\cos x & \cos x \end{pmatrix}$'
  - key: 'd'
    text: '$\begin{pmatrix} \sin x & \cos x \\ -\cos x & \sin x \end{pmatrix}$'
correct_choice:
  - 'd'
verification: 'self-derived'
verification_script: null
source_files:
  - 'previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/PILGAN UAS SEARCHABLE.pdf (p. 14)'
rubric_files: []
has_diagram: false
---

## Problem

Berikut ini yang merupakan matriks standard dari transformasi linear isometri adalah...

## Hint

The standard matrix of an isometry must be orthogonal: its rows are orthonormal, so its determinant is $\pm 1$.

## Solution

An isometry of $R^2$ has an orthogonal standard matrix, so its rows must be orthonormal.

- **a** rows $(\sin x, \cos x)$ and $(-\sin x, -\cos x)$ have dot product $-\sin^2 x - \cos^2 x = -1$.
- **b** rows $(-\cos x, \cos x)$ and $(\sin x, \sin x)$ have norms $\sqrt{2}|\cos x|$ and $\sqrt{2}|\sin x|$, not $1$.
- **c** rows $(\sin x, -\sin x)$ and $(-\cos x, \cos x)$ have norms $\sqrt{2}|\sin x|$ and $\sqrt{2}|\cos x|$.
- **d** rows $(\sin x, \cos x)$ and $(-\cos x, \sin x)$ satisfy $\sin^2 x + \cos^2 x = 1$ and dot product $-\sin x\cos x + \cos x\sin x = 0$.

Also $\det$ of **d** is $\sin^2 x + \cos^2 x = 1$, while a and c have determinant $0$. The answer is **d**.
