---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–8, find $\overline{A}$, $\operatorname{Re}(A)$, $\operatorname{Im}(A)$, $\det(A)$, and $\operatorname{tr}(A)$.

7. $A = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix}$

## Hint

Take the conjugate, real part, and imaginary part entry by entry, and use $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$ and $\operatorname{tr}(A) = a + d$.

## Solution

For $A = \begin{bmatrix} -5i & 4 \\ 2 - i & 1 + 5i \end{bmatrix}$:

$$\overline{A} = \begin{bmatrix} 5i & 4 \\ 2 + i & 1 - 5i \end{bmatrix}, \qquad \operatorname{Re}(A) = \begin{bmatrix} 0 & 4 \\ 2 & 1 \end{bmatrix}, \qquad \operatorname{Im}(A) = \begin{bmatrix} -5 & 0 \\ -1 & 5 \end{bmatrix}.$$

The determinant is

$$\det(A) = (-5i)(1 + 5i) - 4(2 - i) = -5i - 25i^2 - 8 + 4i = 25 - 8 - i = 17 - i,$$

and the trace is

$$\operatorname{tr}(A) = -5i + (1 + 5i) = 1.$$
