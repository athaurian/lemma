---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q193.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

Verify Theorem 1.7.4 for the given matrix $A$.

(a) $A=\begin{bmatrix}2&-1\\-1&3\end{bmatrix}$

(b) $A=\begin{bmatrix}1&-2&3\\-2&1&-7\\3&-7&4\end{bmatrix}$

## Hint

Compute $A^{-1}$ and check that it is symmetric.

## Solution

(a) $\det A=5$ and $A^{-1}=\frac15\begin{bmatrix}3&1\\1&2\end{bmatrix}$, which is symmetric.

(b) $\det A=14$ and
$$A^{-1}=\frac{1}{14}\begin{bmatrix}-45&-13&11\\-13&-5&1\\11&1&-3\end{bmatrix}=\begin{bmatrix}-\frac{45}{14}&-\frac{13}{14}&\frac{11}{14}\\-\frac{13}{14}&-\frac{5}{14}&\frac{1}{14}\\\frac{11}{14}&\frac{1}{14}&-\frac{3}{14}\end{bmatrix},$$
which is symmetric. (Both cases illustrate Theorem 1.7.4: the inverse of an invertible symmetric matrix is symmetric.)
