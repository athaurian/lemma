---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 49
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q207.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 89 / book p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

Starting with the formula stated in Exercise T1 of Section 1.5, derive a formula for the inverse of the "block diagonal" matrix
$$\begin{bmatrix}D_1&0\\0&D_2\end{bmatrix}$$
in which $D_1$ and $D_2$ are invertible, and use your result to compute the inverse of the matrix
$$M=\begin{bmatrix}1.24&2.37&0&0\\3.08&-1.01&0&0\\0&0&2.76&4.92\\0&0&3.23&5.54\end{bmatrix}$$

## Hint

In the general formula take $B=C=0$, so the middle terms disappear.

## Solution

With $A=D_1$, $B=0$, $C=0$, $D=D_2$ in the formula
$$\begin{bmatrix}A&B\\C&D\end{bmatrix}^{-1}=\begin{bmatrix}A^{-1}+A^{-1}B(D-CA^{-1}B)^{-1}CA^{-1}&-A^{-1}B(D-CA^{-1}B)^{-1}\\-(D-CA^{-1}B)^{-1}CA^{-1}&(D-CA^{-1}B)^{-1}\end{bmatrix}$$
all the middle terms vanish and we get
$$\begin{bmatrix}D_1&0\\0&D_2\end{bmatrix}^{-1}=\begin{bmatrix}D_1^{-1}&0\\0&D_2^{-1}\end{bmatrix}.$$
For $D_1=\begin{bmatrix}1.24&2.37\\3.08&-1.01\end{bmatrix}$ and $D_2=\begin{bmatrix}2.76&4.92\\3.23&5.54\end{bmatrix}$,
$$M^{-1}=\begin{bmatrix}0.1181&0.2771&0&0\\0.3602&-0.1450&0&0\\0&0&-9.2149&8.1836\\0&0&5.3726&-4.5908\end{bmatrix}$$
with entries rounded to four decimal places.
