---
id: "alin-uas-jawab-pg-uas-1-q45"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 45
question_label: "45"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\begin{pmatrix} \\sin x & \\cos x \\\\ -\\sin x & -\\cos x \\end{pmatrix}$"
  - key: "b"
    text: "$\\begin{pmatrix} -\\cos x & \\cos x \\\\ \\sin x & \\sin x \\end{pmatrix}$"
  - key: "c"
    text: "$\\begin{pmatrix} \\sin x & -\\sin x \\\\ -\\cos x & \\cos x \\end{pmatrix}$"
  - key: "d"
    text: "$\\begin{pmatrix} \\sin x & \\cos x \\\\ -\\cos x & \\sin x \\end{pmatrix}$"
correct_choice: "d"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 14)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 14)"
has_diagram: false
audit_notes:
  - "No key marking. Option b is orthogonal only for special x (where cos 2x = 0), while d is orthogonal for every x."
---

## Problem

Berikut ini yang merupakan matriks standard dari transformasi linear isometri adalah...

a. $\begin{pmatrix} \sin x & \cos x \\ -\sin x & -\cos x \end{pmatrix}$

b. $\begin{pmatrix} -\cos x & \cos x \\ \sin x & \sin x \end{pmatrix}$

c. $\begin{pmatrix} \sin x & -\sin x \\ -\cos x & \cos x \end{pmatrix}$

d. $\begin{pmatrix} \sin x & \cos x \\ -\cos x & \sin x \end{pmatrix}$

## Hint

A $2 \times 2$ matrix is an isometry exactly when it is orthogonal, so its columns must be orthonormal.

## Solution

The answer is **d**. Its columns $(\sin x, -\cos x)$ and $(\cos x, \sin x)$ both have length $\sqrt{\sin^2 x + \cos^2 x} = 1$ and their dot product is $\sin x \cos x - \cos x \sin x = 0$, so the matrix is orthogonal for every $x$. Option a has columns of length $\sqrt{2}|\sin x|$, option b has columns with dot product $-\cos^2 x + \sin^2 x = -\cos 2x$, and option c has columns that are negatives of each other.

## Rubric Notes

Source markings: no highlight, the saved answer is b.
