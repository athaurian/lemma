---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q154.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

18. Consider the matrices
$$A=\begin{bmatrix}2&1&2\\2&2&-2\\3&1&1\end{bmatrix}\quad\text{and}\quad x=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$$

a. Show that the equation $Ax=x$ can be rewritten as $(A-I)x=0$ and use this result to solve $Ax=x$ for $x$.

b. Solve $Ax=4x$.

## Hint

Move all terms to one side and factor out $x$. Each part becomes a homogeneous system whose coefficient matrix is $A-\lambda I$.

## Solution

a. Since $x=Ix$,
$$Ax=x\iff Ax-x=0\iff Ax-Ix=0\iff(A-I)x=0.$$
Here $A-I=\begin{bmatrix}1&1&2\\2&1&-2\\3&1&0\end{bmatrix}$, and
$$\det(A-I)=1(0-(-2))-1(0-(-6))+2(2-3)=2-6-2=-6\neq0.$$
So $A-I$ is invertible, the reduced row echelon form is $I_3$, and $(A-I)x=0$ has only the trivial solution
$$x=\begin{bmatrix}0\\0\\0\end{bmatrix},$$
that is $x_1=x_2=x_3=0$.

b. $Ax=4x\iff Ax-4x=0\iff(A-4I)x=0$, where
$$A-4I=\begin{bmatrix}-2&1&2\\2&-2&-2\\3&1&-3\end{bmatrix}.$$
Reducing to reduced row echelon form,
$$\begin{bmatrix}-2&1&2\\2&-2&-2\\3&1&-3\end{bmatrix}\longrightarrow\begin{bmatrix}1&0&-1\\0&1&0\\0&0&0\end{bmatrix},$$
so $x_1-x_3=0$ and $x_2=0$. Therefore
$$x=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}t\\0\\t\end{bmatrix}=t\begin{bmatrix}1\\0\\1\end{bmatrix}$$
with $t$ an arbitrary scalar.
