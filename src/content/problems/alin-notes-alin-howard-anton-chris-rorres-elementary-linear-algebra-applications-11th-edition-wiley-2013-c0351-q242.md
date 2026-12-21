---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q242"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q242.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find parametric equations for all least squares solutions of $A\mathbf{x}=\mathbf{b}$, and confirm that all of the solutions have the same error vector.

$$A=\begin{bmatrix} 1 & 3 \\ -2 & -6 \\ 3 & 9 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$$

## Hint

Solve $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$. The second column of $A$ is three times the first, so there will be one free parameter.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 14 & 42 \\ 42 & 126 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 4 \\ 12 \end{bmatrix}.$$

The second normal equation is three times the first, so both reduce to

$$x_1+3x_2=\frac{2}{7}.$$

Taking $x_2=t$ as a parameter,

$$x_1=\frac{2}{7}-3t, \qquad x_2=t \qquad (t\in\mathbb{R}).$$

Since $x_1+3x_2=2/7$ for every solution,

$$A\mathbf{x}=\begin{bmatrix} x_1+3x_2 \\ -2(x_1+3x_2) \\ 3(x_1+3x_2) \end{bmatrix}=\begin{bmatrix} 2/7 \\ -4/7 \\ 6/7 \end{bmatrix},$$

so the error vector is

$$\mathbf{b}-A\mathbf{x}=\begin{bmatrix} 1-2/7 \\ 4/7 \\ 1-6/7 \end{bmatrix}=\begin{bmatrix} 5/7 \\ 4/7 \\ 1/7 \end{bmatrix},$$

which is independent of $t$.
