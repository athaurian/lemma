---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$(ABC)^T=C^TB^TA^T$$

## Hint

Use $A,B,C$ from Exercises 5-7 and compute both sides.

## Solution

With $A=\begin{bmatrix}2&-3\\4&4\end{bmatrix}$, $B=\begin{bmatrix}3&1\\5&2\end{bmatrix}$, $C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$,
$$ABC=\begin{bmatrix}-18&-12\\64&36\end{bmatrix},\quad (ABC)^T=\begin{bmatrix}-18&64\\-12&36\end{bmatrix}.$$
Also $C^TB^TA^T=\begin{bmatrix}2&0\\0&3\end{bmatrix}\begin{bmatrix}3&5\\1&2\end{bmatrix}\begin{bmatrix}2&4\\-3&4\end{bmatrix}=\begin{bmatrix}-18&64\\-12&36\end{bmatrix}$. Both sides are equal.
