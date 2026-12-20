---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q51.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, compute the following using the given matrix $A$.
(a) $A^3$ (b) $A^{-3}$ (c) $A^2-2A+I$

$$A=\begin{bmatrix}3&1\\2&1\end{bmatrix}$$

## Hint

Compute $A^2$ and $A^{-1}$ first, and use $A^{-3}=(A^{-1})^3$.

## Solution

$A^2=\begin{bmatrix}11&4\\8&3\end{bmatrix}$, $A^{-1}=\begin{bmatrix}1&-1\\-2&3\end{bmatrix}$ (since $\det A=1$).

(a) $A^3=A^2A=\begin{bmatrix}41&15\\30&11\end{bmatrix}$.

(b) $A^{-2}=\begin{bmatrix}3&-4\\-8&11\end{bmatrix}$, so $A^{-3}=A^{-2}A^{-1}=\begin{bmatrix}11&-15\\-30&41\end{bmatrix}$.

(c) $A^2-2A+I=\begin{bmatrix}11&4\\8&3\end{bmatrix}-\begin{bmatrix}6&2\\4&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}6&2\\4&2\end{bmatrix}$.
