---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 35
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q131.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

It can be proved that if the partitioned matrix
$$\begin{bmatrix}A&B\\C&D\end{bmatrix}$$
is invertible, then its inverse is
$$\begin{bmatrix}A^{-1}+A^{-1}B(D-CA^{-1}B)^{-1}CA^{-1}&-A^{-1}B(D-CA^{-1}B)^{-1}\\-(D-CA^{-1}B)^{-1}CA^{-1}&(D-CA^{-1}B)^{-1}\end{bmatrix}$$
provided that all of the inverses on the right side exist. Use this result to find the inverse of the matrix
$$\begin{bmatrix}1&2&1&0\\0&-1&0&1\\0&0&2&0\\0&0&3&3\end{bmatrix}$$

## Solution

Take $A=\begin{bmatrix}1&2\\0&-1\end{bmatrix}$, $B=\begin{bmatrix}1&0\\0&1\end{bmatrix}$, $C=\begin{bmatrix}0&0\\0&0\end{bmatrix}$, $D=\begin{bmatrix}2&0\\3&3\end{bmatrix}$. Then $A^{-1}=\begin{bmatrix}1&2\\0&-1\end{bmatrix}$, $D^{-1}=\begin{bmatrix}\frac12&0\\-\frac12&\frac13\end{bmatrix}$, and since $C=0$,
$$\begin{bmatrix}A&B\\0&D\end{bmatrix}^{-1}=\begin{bmatrix}A^{-1}&-A^{-1}BD^{-1}\\0&D^{-1}\end{bmatrix}=\begin{bmatrix}1&2&\frac12&-\frac23\\0&-1&-\frac12&\frac13\\0&0&\frac12&0\\0&0&-\frac12&\frac13\end{bmatrix}.$$

## Hint

Identify the four blocks and apply the formula, noting that $C=0$ simplifies the middle terms.
