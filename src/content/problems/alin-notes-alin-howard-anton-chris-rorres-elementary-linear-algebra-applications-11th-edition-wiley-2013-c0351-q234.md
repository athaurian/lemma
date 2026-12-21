---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q234"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q234.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-6, find the least squares solution of the equation $A\mathbf{x}=\mathbf{b}$.

$$A=\begin{bmatrix} 2 & -2 \\ 1 & 1 \\ 3 & 1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}$$

## Hint

Form $A^{T}A$ and $A^{T}\mathbf{b}$, then solve the normal equation. Here $A^{T}A$ is diagonal, so the system decouples.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 2 & 1 & 3 \\ -2 & 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & -2 \\ 1 & 1 \\ 3 & 1 \end{bmatrix}=\begin{bmatrix} 14 & 0 \\ 0 & 6 \end{bmatrix}$$

and

$$A^{T}\mathbf{b}=\begin{bmatrix} 2 & 1 & 3 \\ -2 & 1 & 1 \end{bmatrix}\begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}=\begin{bmatrix} 6 \\ -4 \end{bmatrix}.$$

The normal equation is therefore

$$\begin{bmatrix} 14 & 0 \\ 0 & 6 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}=\begin{bmatrix} 6 \\ -4 \end{bmatrix},$$

which gives

$$x_1=\frac{6}{14}=\frac{3}{7}, \qquad x_2=-\frac{4}{6}=-\frac{2}{3}.$$

So the least squares solution is

$$\mathbf{x}=\left(\frac{3}{7}, -\frac{2}{3}\right).$$
