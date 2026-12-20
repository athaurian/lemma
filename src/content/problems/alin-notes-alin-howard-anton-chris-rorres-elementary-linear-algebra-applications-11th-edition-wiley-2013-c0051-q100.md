---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q100.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6 an elementary matrix $E$ and a matrix $A$ are given. Identify the row operation corresponding to $E$ and verify that the product $EA$ results from applying the row operation to $A$.

(a) $E=\begin{bmatrix}-6&0\\0&1\end{bmatrix}$, $A=\begin{bmatrix}-1&-2&5&-1\\3&-6&-6&-6\end{bmatrix}$

(b) $E=\begin{bmatrix}1&0&0\\-4&1&0\\0&0&1\end{bmatrix}$, $A=\begin{bmatrix}2&-1&0&-4&-4\\1&-3&-1&5&3\\2&0&1&3&-1\end{bmatrix}$

(c) $E=\begin{bmatrix}1&0&0\\0&5&0\\0&0&1\end{bmatrix}$, $A=\begin{bmatrix}1&4\\2&5\\3&6\end{bmatrix}$

## Hint

See which rows of the identity matrix $E$ changes and how.

## Solution

(a) $E$ is $I_2$ with row 1 multiplied by $-6$, so $EA$ multiplies row 1 of $A$ by $-6$: $EA=\begin{bmatrix}6&12&-30&6\\3&-6&-6&-6\end{bmatrix}$.

(b) $E$ is $I_3$ with $-4$ times row 1 added to row 2, so $EA$ adds $-4$ times row 1 of $A$ to row 2: $EA=\begin{bmatrix}2&-1&0&-4&-4\\-7&1&-1&21&19\\2&0&1&3&-1\end{bmatrix}$.

(c) $E$ is $I_3$ with row 2 multiplied by $5$, so $EA$ multiplies row 2 of $A$ by $5$: $EA=\begin{bmatrix}1&4\\10&25\\3&6\end{bmatrix}$.
