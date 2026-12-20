---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q198.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

If the $n\times n$ matrix $A$ can be expressed as $A=LU$, where $L$ is a lower triangular matrix and $U$ is an upper triangular matrix, then the linear system $A\mathbf{x}=\mathbf{b}$ can be expressed as $LU\mathbf{x}=\mathbf{b}$ and can be solved in two steps:

*Step 1.* Let $U\mathbf{x}=\mathbf{y}$, so that $LU\mathbf{x}=\mathbf{b}$ can be expressed as $L\mathbf{y}=\mathbf{b}$. Solve this system.

*Step 2.* Solve the system $U\mathbf{x}=\mathbf{y}$ for $\mathbf{x}$.

In each part, use this two-step method to solve the given system.

(a)
$$\begin{bmatrix}1&0&0\\-2&3&0\\2&4&1\end{bmatrix}\begin{bmatrix}2&-1&3\\0&1&2\\0&0&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}1\\-2\\0\end{bmatrix}$$

(b)
$$\begin{bmatrix}2&0&0\\4&1&0\\-3&-2&3\end{bmatrix}\begin{bmatrix}3&-5&2\\0&4&1\\0&0&2\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}4\\-5\\2\end{bmatrix}$$

## Hint

First solve $L\mathbf{y}=\mathbf{b}$ by forward substitution, then $U\mathbf{x}=\mathbf{y}$ by back substitution.

## Solution

(a) $L\mathbf{y}=\mathbf{b}$ gives $\mathbf{y}=\begin{bmatrix}1\\0\\-2\end{bmatrix}$, then $U\mathbf{x}=\mathbf{y}$ gives
$$\mathbf{x}=\begin{bmatrix}\frac74\\1\\-\frac12\end{bmatrix}.$$

(b) $L\mathbf{y}=\mathbf{b}$ gives $\mathbf{y}=\begin{bmatrix}2\\-13\\-6\end{bmatrix}$, then $U\mathbf{x}=\mathbf{y}$ gives
$$\mathbf{x}=\begin{bmatrix}-\frac32\\-\frac52\\-3\end{bmatrix}.$$
