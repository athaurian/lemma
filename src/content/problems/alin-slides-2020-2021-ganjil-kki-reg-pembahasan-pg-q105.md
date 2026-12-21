---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q105"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 34)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: b is selected."
---

## Problem

Berikut ini yang merupakan matriks standard dari transformasi linear isometri adalah...

a. $\begin{pmatrix} \sin x & \cos x \\ -\sin x & -\cos x \end{pmatrix}$

b. $\begin{pmatrix} -\cos x & \cos x \\ \sin x & \sin x \end{pmatrix}$

c. $\begin{pmatrix} \sin x & -\sin x \\ -\cos x & \cos x \end{pmatrix}$

d. $\begin{pmatrix} \sin x & \cos x \\ -\cos x & \sin x \end{pmatrix}$

## Hint

A matrix represents an isometry exactly when it is orthogonal: its columns are orthonormal.

## Solution

Check the columns of each matrix for unit length and mutual orthogonality.

- a. The first column is $(\sin x, -\sin x)$, with length $\sqrt{2}|\sin x| \neq 1$.
- b. The columns are $(-\cos x, \sin x)$ and $(\cos x, \sin x)$, with dot product $\sin^{2}x - \cos^{2}x$, which is not always $0$.
- c. The columns are $(\sin x, -\cos x)$ and $(-\sin x, \cos x)$, the second is minus the first, so their dot product is $-1$.
- d. The columns are $(\sin x, -\cos x)$ and $(\cos x, \sin x)$, both of unit length with dot product $\sin x\cos x - \cos x\sin x = 0$. The determinant is $\sin^{2}x + \cos^{2}x = 1$.

The answer is **d**.
