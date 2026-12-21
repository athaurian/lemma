---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q246"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q246.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, use Theorem 6.4.2 to find the orthogonal projection of $\mathbf{b}$ on the column space of $A$, and check your result using Theorem 6.4.4.

$$A=\begin{bmatrix} 5 & 1 \\ 1 & 3 \\ 4 & -2 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} -4 \\ 2 \\ 3 \end{bmatrix}$$

## Hint

Solve the normal equation for $\hat{\mathbf{x}}$, project with $A\hat{\mathbf{x}}$, and confirm the same vector comes from $A(A^{T}A)^{-1}A^{T}\mathbf{b}$.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 42 & 0 \\ 0 & 14 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} -6 \\ -4 \end{bmatrix}.$$

The normal system is diagonal, so

$$x_1=-\frac{6}{42}=-\frac{1}{7}, \qquad x_2=-\frac{4}{14}=-\frac{2}{7}.$$

By Theorem 6.4.2 the projection is

$$\operatorname{proj}_{W}\mathbf{b}=A\hat{\mathbf{x}}=\begin{bmatrix} 5 & 1 \\ 1 & 3 \\ 4 & -2 \end{bmatrix}\begin{bmatrix} -1/7 \\ -2/7 \end{bmatrix}=\begin{bmatrix} -7/7 \\ -7/7 \\ 0 \end{bmatrix}=\begin{bmatrix} -1 \\ -1 \\ 0 \end{bmatrix}.$$

For the check, Theorem 6.4.4 gives

$$A(A^{T}A)^{-1}A^{T}\mathbf{b}=A\begin{bmatrix} -6/42 \\ -4/14 \end{bmatrix}=A\begin{bmatrix} -1/7 \\ -2/7 \end{bmatrix}=\begin{bmatrix} -1 \\ -1 \\ 0 \end{bmatrix},$$

the same vector.
