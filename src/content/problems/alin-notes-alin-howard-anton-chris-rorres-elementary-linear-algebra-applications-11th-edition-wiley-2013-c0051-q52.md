---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q52.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, compute the following using the given matrix $A$.
(a) $A^3$ (b) $A^{-3}$ (c) $A^2-2A+I$

$$A=\begin{bmatrix}2&0\\4&1\end{bmatrix}$$

## Hint

Compute $A^2$ and $A^{-1}$ first, and use $A^{-3}=(A^{-1})^3$.

## Solution

$A^2=\begin{bmatrix}4&0\\12&1\end{bmatrix}$, $A^{-1}=\begin{bmatrix}\frac12&0\\-2&1\end{bmatrix}$ (since $\det A=2$).

(a) $A^3=A^2A=\begin{bmatrix}8&0\\28&1\end{bmatrix}$.

(b) $A^{-2}=\begin{bmatrix}\frac14&0\\-3&1\end{bmatrix}$, so $A^{-3}=A^{-2}A^{-1}=\begin{bmatrix}\frac18&0\\-\frac72&1\end{bmatrix}$.

(c) $A^2-2A+I=\begin{bmatrix}4&0\\12&1\end{bmatrix}-\begin{bmatrix}4&0\\8&2\end{bmatrix}+\begin{bmatrix}1&0\\0&1\end{bmatrix}=\begin{bmatrix}1&0\\4&0\end{bmatrix}$.
