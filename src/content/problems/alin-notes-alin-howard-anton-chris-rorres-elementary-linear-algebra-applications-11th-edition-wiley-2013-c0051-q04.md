---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, find matrices $A$, $\mathbf{x}$, and $\mathbf{b}$ that express the given linear system as a single matrix equation $A\mathbf{x}=\mathbf{b}$, and write out this matrix equation.

(a)
$$\begin{aligned} 2x_1-3x_2+5x_3&=7\\ 9x_1-x_2+x_3&=-1\\ x_1+5x_2+4x_3&=0\end{aligned}$$

(b)
$$\begin{aligned} 3x_1+3x_2+3x_3&=-3\\ -x_1-5x_2-2x_3&=3\\ -4x_2+x_3&=0\end{aligned}$$

## Hint

Each equation contributes one row: its coefficients form a row of $A$, the unknowns form $\mathbf{x}$, and its right-hand side is an entry of $\mathbf{b}$.

## Solution

(a) $A=\begin{bmatrix}2&-3&5\\9&-1&1\\1&5&4\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}7\\-1\\0\end{bmatrix}$, so
$$\begin{bmatrix}2&-3&5\\9&-1&1\\1&5&4\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}7\\-1\\0\end{bmatrix}.$$

(b) $A=\begin{bmatrix}3&3&3\\-1&-5&-2\\0&-4&1\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}-3\\3\\0\end{bmatrix}$, so
$$\begin{bmatrix}3&3&3\\-1&-5&-2\\0&-4&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}-3\\3\\0\end{bmatrix}.$$
