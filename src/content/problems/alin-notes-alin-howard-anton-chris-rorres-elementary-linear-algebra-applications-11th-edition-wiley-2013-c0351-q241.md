---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q241"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q241.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, find parametric equations for all least squares solutions of $A\mathbf{x}=\mathbf{b}$, and confirm that all of the solutions have the same error vector.

$$A=\begin{bmatrix} 2 & 1 \\ 4 & 2 \\ -2 & -1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 3 \\ 2 \\ 1 \end{bmatrix}$$

## Hint

Solve the normal equation $A^{T}A\mathbf{x}=A^{T}\mathbf{b}$. Since the columns of $A$ are linearly dependent, $A^{T}A$ is singular and the solutions form a line.

## Solution

Compute

$$A^{T}A=\begin{bmatrix} 24 & 12 \\ 12 & 6 \end{bmatrix}, \qquad A^{T}\mathbf{b}=\begin{bmatrix} 12 \\ 6 \end{bmatrix}.$$

Both normal equations reduce to $24x_1+12x_2=12$, that is,

$$2x_1+x_2=1.$$

Taking $x_2=t$ as a parameter,

$$x_1=\frac{1-t}{2}, \qquad x_2=t \qquad (t\in\mathbb{R}).$$

Now $A\mathbf{x}=(2x_1+x_2, 4x_1+2x_2, -2x_1-x_2)=(1,2,-1)$ because $2x_1+x_2=1$ for every solution. Hence the error vector is

$$\mathbf{b}-A\mathbf{x}=\begin{bmatrix} 3 \\ 2 \\ 1 \end{bmatrix}-\begin{bmatrix} 1 \\ 2 \\ -1 \end{bmatrix}=\begin{bmatrix} 2 \\ 0 \\ 2 \end{bmatrix},$$

which does not depend on $t$.
