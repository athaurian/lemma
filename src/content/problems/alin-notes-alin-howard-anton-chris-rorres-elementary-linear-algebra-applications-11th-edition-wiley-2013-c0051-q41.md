---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q41.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

Find the inverse of
$$\begin{bmatrix}\frac12(e^x+e^{-x})&\frac12(e^x-e^{-x})\\\frac12(e^x-e^{-x})&\frac12(e^x+e^{-x})\end{bmatrix}$$

## Hint

Write $\cosh x=\frac12(e^x+e^{-x})$ and $\sinh x=\frac12(e^x-e^{-x})$, then use $\cosh^2x-\sinh^2x=1$.

## Solution

Let $c=\cosh x$ and $s=\sinh x$. The matrix is $\begin{bmatrix}c&s\\s&c\end{bmatrix}$ with determinant $c^2-s^2=1$, so its inverse is
$$\begin{bmatrix}c&-s\\-s&c\end{bmatrix}=\begin{bmatrix}\frac12(e^x+e^{-x})&-\frac12(e^x-e^{-x})\\-\frac12(e^x-e^{-x})&\frac12(e^x+e^{-x})\end{bmatrix}.$$
