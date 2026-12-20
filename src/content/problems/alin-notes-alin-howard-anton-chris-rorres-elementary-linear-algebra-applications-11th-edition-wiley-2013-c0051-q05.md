---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, find matrices $A$, $\mathbf{x}$, and $\mathbf{b}$ that express the given linear system as a single matrix equation $A\mathbf{x}=\mathbf{b}$, and write out this matrix equation.

(a)
$$\begin{aligned} x_1-2x_2+3x_3&=-3\\ 2x_1+x_2&=0\\ -3x_2+4x_3&=1\\ x_1+x_3&=5\end{aligned}$$

(b)
$$\begin{aligned} 4x_1-3x_3+x_4&=1\\ 5x_1+x_2-8x_4&=3\\ 2x_1-5x_2+9x_3-x_4&=0\\ 3x_2-x_3+7x_4&=2\end{aligned}$$

## Hint

Use one row of $A$ per equation, putting a zero coefficient wherever a variable is missing.

## Solution

(a) $A=\begin{bmatrix}1&-2&3\\2&1&0\\0&-3&4\\1&0&1\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}-3\\0\\1\\5\end{bmatrix}$, so
$$\begin{bmatrix}1&-2&3\\2&1&0\\0&-3&4\\1&0&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\end{bmatrix}=\begin{bmatrix}-3\\0\\1\\5\end{bmatrix}.$$

(b) $A=\begin{bmatrix}4&0&-3&1\\5&1&0&-8\\2&-5&9&-1\\0&3&-1&7\end{bmatrix}$, $\mathbf{x}=\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}$, $\mathbf{b}=\begin{bmatrix}1\\3\\0\\2\end{bmatrix}$, so
$$\begin{bmatrix}4&0&-3&1\\5&1&0&-8\\2&-5&9&-1\\0&3&-1&7\end{bmatrix}\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}=\begin{bmatrix}1\\3\\0\\2\end{bmatrix}.$$
