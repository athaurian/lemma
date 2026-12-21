---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q245"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q245.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, use Theorem 6.4.2 to find the orthogonal projection of $\mathbf{b}$ on the column space of $A$, and check your result using Theorem 6.4.4.

$$A=\begin{bmatrix} 1 & -1 \\ 3 & 2 \\ -2 & 4 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 4 \\ 1 \\ 3 \end{bmatrix}$$

## Hint

Theorem 6.4.2 says the projection is $A\hat{\mathbf{x}}$, where $\hat{\mathbf{x}}$ is any least squares solution. Find $\hat{\mathbf{x}}$ from the normal equation, then compare with $A(A^{T}A)^{-1}A^{T}\mathbf{b}$ from Theorem 6.4.4.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 14 & -3 \\ -3 & 21 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 1 \\ 10 \end{bmatrix}.$$

The normal equation is

$$\begin{bmatrix} 14 & -3 \\ -3 & 21 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}=\begin{bmatrix} 1 \\ 10 \end{bmatrix}.$$

Its determinant is $285$, so

$$x_1=\frac{21+30}{285}=\frac{17}{95}, \qquad x_2=\frac{140+3}{285}=\frac{143}{285}.$$

By Theorem 6.4.2 the projection is

$$\operatorname{proj}_{W}\mathbf{b}=A\hat{\mathbf{x}}=\begin{bmatrix} 1 & -1 \\ 3 & 2 \\ -2 & 4 \end{bmatrix}\begin{bmatrix} 17/95 \\ 143/285 \end{bmatrix}=\begin{bmatrix} -92/285 \\ 439/285 \\ 470/285 \end{bmatrix}=\begin{bmatrix} -92/285 \\ 439/285 \\ 94/57 \end{bmatrix}.$$

For the check, Theorem 6.4.4 gives $A(A^{T}A)^{-1}A^{T}\mathbf{b}$, and

$$(A^{T}A)^{-1}A^{T}\mathbf{b}=\frac{1}{285}\begin{bmatrix} 21 & 3 \\ 3 & 14 \end{bmatrix}\begin{bmatrix} 1 \\ 10 \end{bmatrix}=\begin{bmatrix} 17/95 \\ 143/285 \end{bmatrix},$$

which is the same $\hat{\mathbf{x}}$, so the two theorems give the same projection.
