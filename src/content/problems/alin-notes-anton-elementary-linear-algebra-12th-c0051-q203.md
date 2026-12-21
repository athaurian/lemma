---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q203.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

40. If the $n\times n$ matrix $A$ can be expressed as $A=LU$, where $L$ is a lower triangular matrix and $U$ is an upper triangular matrix, then the linear system $A\mathbf{x}=\mathbf{b}$ can be expressed as $LU\mathbf{x}=\mathbf{b}$ and can be solved in two steps:

Step 1. Let $U\mathbf{x}=\mathbf{y}$, so that $LU\mathbf{x}=\mathbf{b}$ can be expressed as $L\mathbf{y}=\mathbf{b}$. Solve this system.

Step 2. Solve the system $U\mathbf{x}=\mathbf{y}$ for $\mathbf{x}$.

In each part, use this two-step method to solve the given system.

(a) $\begin{bmatrix}1&0&0\\-2&3&0\\2&4&1\end{bmatrix}\begin{bmatrix}2&-1&3\\0&1&2\\0&0&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}1\\-2\\0\end{bmatrix}$

(b) $\begin{bmatrix}2&0&0\\4&1&0\\-3&-2&3\end{bmatrix}\begin{bmatrix}3&-5&2\\0&4&1\\0&0&2\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}4\\-5\\2\end{bmatrix}$

## Hint

Solve $L\mathbf{y}=\mathbf{b}$ first by forward substitution, then solve $U\mathbf{x}=\mathbf{y}$ by back substitution.

## Solution

(a) Step 1, solve $L\mathbf{y}=\mathbf{b}$ with $L=\begin{bmatrix}1&0&0\\-2&3&0\\2&4&1\end{bmatrix}$ and $\mathbf{b}=(1,-2,0)$:

$$y_1=1,\qquad -2y_1+3y_2=-2\Rightarrow y_2=0,\qquad 2y_1+4y_2+y_3=0\Rightarrow y_3=-2$$

Step 2, solve $U\mathbf{x}=\mathbf{y}$ with $U=\begin{bmatrix}2&-1&3\\0&1&2\\0&0&4\end{bmatrix}$ and $\mathbf{y}=(1,0,-2)$:

$$4x_3=-2\Rightarrow x_3=-\frac{1}{2},\qquad x_2+2x_3=0\Rightarrow x_2=1,\qquad 2x_1-x_2+3x_3=1\Rightarrow x_1=\frac{7}{4}$$

So $\mathbf{x}=(7/4,\,1,\,-1/2)$.

(b) Step 1, solve $L\mathbf{y}=\mathbf{b}$ with $L=\begin{bmatrix}2&0&0\\4&1&0\\-3&-2&3\end{bmatrix}$ and $\mathbf{b}=(4,-5,2)$:

$$2y_1=4\Rightarrow y_1=2,\qquad 4y_1+y_2=-5\Rightarrow y_2=-13,\qquad -3y_1-2y_2+3y_3=2\Rightarrow y_3=-6$$

Step 2, solve $U\mathbf{x}=\mathbf{y}$ with $U=\begin{bmatrix}3&-5&2\\0&4&1\\0&0&2\end{bmatrix}$ and $\mathbf{y}=(2,-13,-6)$:

$$2x_3=-6\Rightarrow x_3=-3,\qquad 4x_2+x_3=-13\Rightarrow x_2=-\frac{5}{2},\qquad 3x_1-5x_2+2x_3=2\Rightarrow x_1=-\frac{3}{2}$$

So $\mathbf{x}=(-3/2,\,-5/2,\,-3)$.
