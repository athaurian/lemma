---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q254"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.4, Exercise Set 6.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es64"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q254.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 400 / book p. 386)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, a $QR$-factorization of $A$ is given. Use it to find the least squares solution of $A\mathbf{x}=\mathbf{b}$.

$$A=\begin{bmatrix} 3 & -6 \\ 4 & -8 \\ 0 & 1 \end{bmatrix}=\begin{bmatrix} 3/5 & 0 \\ 4/5 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 5 & -10 \\ 0 & 1 \end{bmatrix}, \qquad \mathbf{b}=\begin{bmatrix} -1 \\ 7 \\ 2 \end{bmatrix}$$

## Hint

Solve $R\mathbf{x}=Q^{T}\mathbf{b}$ by back substitution, since $Q^{T}Q=I$.

## Solution

First compute

$$Q^{T}\mathbf{b}=\begin{bmatrix} 3/5 & 4/5 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} -1 \\ 7 \\ 2 \end{bmatrix}=\begin{bmatrix} (-3+28)/5 \\ 2 \end{bmatrix}=\begin{bmatrix} 5 \\ 2 \end{bmatrix}.$$

Now solve

$$\begin{bmatrix} 5 & -10 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}=\begin{bmatrix} 5 \\ 2 \end{bmatrix}.$$

The second row gives $x_2=2$, and the first row gives $5x_1-20=5$, so $x_1=5$. Thus the least squares solution is

$$\mathbf{x}=(5,2).$$
