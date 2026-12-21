---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q253"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q253.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, a $QR$-factorization of $A$ is given. Use it to find the least squares solution of $A\mathbf{x}=\mathbf{b}$.

$$A=\begin{bmatrix} 3 & 1 \\ -4 & 1 \end{bmatrix}=\begin{bmatrix} 3/5 & 4/5 \\ -4/5 & 3/5 \end{bmatrix}\begin{bmatrix} 5 & -1/5 \\ 0 & 7/5 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} 3 \\ 2 \end{bmatrix}$$

## Hint

With $A=QR$, the least squares solution is $\mathbf{x}=R^{-1}Q^{T}\mathbf{b}$, so solve the triangular system $R\mathbf{x}=Q^{T}\mathbf{b}$ by back substitution.

## Solution

First compute

$$Q^{T}\mathbf{b}=\begin{bmatrix} 3/5 & -4/5 \\ 4/5 & 3/5 \end{bmatrix}\begin{bmatrix} 3 \\ 2 \end{bmatrix}=\begin{bmatrix} 1/5 \\ 18/5 \end{bmatrix}.$$

Now solve $R\mathbf{x}=Q^{T}\mathbf{b}$:

$$\begin{bmatrix} 5 & -1/5 \\ 0 & 7/5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}=\begin{bmatrix} 1/5 \\ 18/5 \end{bmatrix}.$$

The second row gives $\frac{7}{5}x_2=\frac{18}{5}$, so $x_2=\frac{18}{7}$. The first row gives $5x_1-\frac{1}{5}x_2=\frac{1}{5}$, hence

$$5x_1=\frac{1}{5}+\frac{18}{35}=\frac{7}{35}+\frac{18}{35}=\frac{25}{35}=\frac{5}{7}, \qquad x_1=\frac{1}{7}.$$

Thus the least squares solution is

$$\mathbf{x}=\left(\frac{1}{7}, \frac{18}{7}\right).$$
