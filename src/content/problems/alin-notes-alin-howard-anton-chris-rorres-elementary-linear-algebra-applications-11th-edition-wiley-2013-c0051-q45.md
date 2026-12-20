---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, verify that the equations are valid for the matrices in Exercises 5-8.
$$(ABC)^{-1}=C^{-1}B^{-1}A^{-1}$$

## Hint

Use $A,B,C$ from Exercises 5-7 and compute both sides.

## Solution

With $A=\begin{bmatrix}2&-3\\4&4\end{bmatrix}$, $B=\begin{bmatrix}3&1\\5&2\end{bmatrix}$, $C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$,
$$ABC=\begin{bmatrix}-18&-12\\64&36\end{bmatrix},\quad (ABC)^{-1}=\begin{bmatrix}\frac{3}{10}&\frac{1}{10}\\-\frac{8}{15}&-\frac{3}{20}\end{bmatrix}.$$
On the other side $C^{-1}=\begin{bmatrix}\frac12&0\\0&\frac13\end{bmatrix}$, $B^{-1}=\begin{bmatrix}2&-1\\-5&3\end{bmatrix}$, $A^{-1}=\begin{bmatrix}\frac15&\frac{3}{20}\\-\frac15&\frac{1}{10}\end{bmatrix}$, and multiplying in the order $C^{-1}B^{-1}A^{-1}$ gives the same matrix $\begin{bmatrix}\frac{3}{10}&\frac{1}{10}\\-\frac{8}{15}&-\frac{3}{20}\end{bmatrix}$.
