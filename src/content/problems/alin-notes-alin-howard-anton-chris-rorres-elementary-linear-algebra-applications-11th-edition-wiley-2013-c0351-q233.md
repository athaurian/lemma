---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q233"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q233.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find the least squares solution of the equation $A\mathbf{x}=\mathbf{b}$.

$$A=\begin{bmatrix} 1 & -1 \\ 2 & 3 \\ 4 & 5 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 2 \\ -1 \\ 5 \end{bmatrix}$$

## Hint

Solve the normal equation $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$, which is a $2\times 2$ system here.

## Solution

The normal equation is $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$. From

$$A^{T}A=\begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 20 \\ 20 \end{bmatrix},$$

we must solve

$$\begin{bmatrix} 21 & 25 \\ 25 & 35 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}=\begin{bmatrix} 20 \\ 20 \end{bmatrix}.$$

The determinant is $(21)(35)-(25)(25)=735-625=110$, so by Cramer's rule or elimination

$$x_1=\frac{20\cdot 35-25\cdot 20}{110}=\frac{200}{110}=\frac{20}{11}, \qquad x_2=\frac{21\cdot 20-25\cdot 20}{110}=\frac{-80}{110}=-\frac{8}{11}.$$

Thus the least squares solution is

$$\mathbf{x}=\left(\frac{20}{11}, -\frac{8}{11}\right).$$
