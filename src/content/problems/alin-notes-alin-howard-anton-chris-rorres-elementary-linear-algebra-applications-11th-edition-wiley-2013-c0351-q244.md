---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q244"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q244.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find parametric equations for all least squares solutions of $A\mathbf{x}=\mathbf{b}$, and confirm that all of the solutions have the same error vector.

$$A=\begin{bmatrix} 3 & 2 & -1 \\ 1 & -4 & 3 \\ 1 & 10 & -7 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 2 \\ -2 \\ 1 \end{bmatrix}$$

## Hint

Reduce the augmented matrix of the normal system $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$ and read off the free variable.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 11 & 12 & -7 \\ 12 & 120 & -84 \\ -7 & -84 & 59 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 5 \\ 22 \\ -15 \end{bmatrix}.$$

Reducing the augmented matrix of the normal system gives

$$\left[\begin{array}{ccc|c} 11 & 12 & -7 & 5 \\ 12 & 120 & -84 & 22 \\ -7 & -84 & 59 & -15 \end{array}\right] \longrightarrow \left[\begin{array}{ccc|c} 1 & 0 & 1/7 & 2/7 \\ 0 & 1 & -5/7 & 13/84 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

Thus, with $x_3=t$,

$$x_1=\frac{2}{7}-\frac{1}{7}t, \qquad x_2=\frac{13}{84}+\frac{5}{7}t, \qquad x_3=t \qquad (t\in\mathbb{R}).$$

Substituting into $A\mathbf{x}$ and simplifying gives

$$\mathbf{b}-A\mathbf{x}=\begin{bmatrix} 5/6 \\ -5/3 \\ -5/6 \end{bmatrix},$$

which does not depend on $t$. The least squares error is

$$\left\|\mathbf{b}-A\mathbf{x}\right\|=\frac{5\sqrt{6}}{6}.$$
