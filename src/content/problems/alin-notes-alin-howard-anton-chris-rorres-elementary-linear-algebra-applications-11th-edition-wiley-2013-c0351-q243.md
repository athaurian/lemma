---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q243"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q243.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find parametric equations for all least squares solutions of $A\mathbf{x}=\mathbf{b}$, and confirm that all of the solutions have the same error vector.

$$A=\begin{bmatrix} -1 & 3 & 2 \\ 2 & 1 & 3 \\ 0 & 1 & 1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 7 \\ 0 \\ -7 \end{bmatrix}$$

## Hint

Compute $A^{T}A$ and $A^{T}\mathbf{b}$, reduce the augmented normal matrix, and read off the free variable.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 5 & -1 & 4 \\ -1 & 11 & 10 \\ 4 & 10 & 14 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} -7 \\ 14 \\ 7 \end{bmatrix}.$$

Reducing the augmented matrix of the normal system gives

$$\left[\begin{array}{ccc|c} 5 & -1 & 4 & -7 \\ -1 & 11 & 10 & 14 \\ 4 & 10 & 14 & 7 \end{array}\right] \longrightarrow \left[\begin{array}{ccc|c} 1 & 0 & 1 & -7/6 \\ 0 & 1 & 1 & 7/6 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

Thus, with $x_3=t$,

$$x_1=-\frac{7}{6}-t, \qquad x_2=\frac{7}{6}-t, \qquad x_3=t \qquad (t\in\mathbb{R}).$$

Substituting into $A\mathbf{x}$,

$$A\mathbf{x}=\begin{bmatrix} 14/3 \\ -7/6 \\ 7/6 \end{bmatrix}$$

for every $t$, so

$$\mathbf{b}-A\mathbf{x}=\begin{bmatrix} 7-14/3 \\ 7/6 \\ -7-7/6 \end{bmatrix}=\begin{bmatrix} 7/3 \\ 7/6 \\ -49/6 \end{bmatrix},$$

whose value does not depend on $t$.
