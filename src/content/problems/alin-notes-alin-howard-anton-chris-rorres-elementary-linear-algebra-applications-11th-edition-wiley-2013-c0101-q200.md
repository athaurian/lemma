---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---
## Problem

Let
$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$
Assuming that $\det(A) = -7$, find
(a) $\det(3A)$
(b) $\det(A^{-1})$
(c) $\det(2A^{-1})$
(d) $\det((2A)^{-1})$
(e) $\det\begin{bmatrix} a & g & d \\ b & h & e \\ c & i & f \end{bmatrix}$

## Hint

Use $\det(kA) = k^{n}\det(A)$ for $n \times n$ matrices, $\det(A^{-1}) = 1/\det(A)$ and $\det(A^{T}) = \det(A)$. For (e), identify the matrix as a transpose with two columns interchanged.

## Solution

Here $n = 3$ and $\det(A) = -7$.

(a) $\det(3A) = 3^{3}\det(A) = 27(-7) = -189$.

(b) $\det(A^{-1}) = \dfrac{1}{\det(A)} = -\dfrac{1}{7}$.

(c) $\det(2A^{-1}) = 2^{3}\det(A^{-1}) = 8\left(-\dfrac{1}{7}\right) = -\dfrac{8}{7}$.

(d) $\det((2A)^{-1}) = \dfrac{1}{\det(2A)} = \dfrac{1}{2^{3}(-7)} = -\dfrac{1}{56}$.

(e) Since $A^{T} = \begin{bmatrix} a & d & g \\ b & e & h \\ c & f & i \end{bmatrix}$, the given matrix is $A^{T}$ with its second and third columns interchanged. One column interchange changes the sign of a determinant, so
$$\det\begin{bmatrix} a & g & d \\ b & h & e \\ c & i & f \end{bmatrix} = -\det(A^{T}) = -\det(A) = 7.$$

## Rubric Notes

Official answer key (p. 748):
- (a) $-189$
- (b) $-1/7$
- (c) $-8/7$
- (d) $-1/56$
- (e) $7$
