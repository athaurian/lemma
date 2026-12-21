---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q142"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q142.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7–8, find $\overline{A}$, $\operatorname{Re}(A)$, $\operatorname{Im}(A)$, $\det(A)$, and $\operatorname{tr}(A)$.

8. $A = \begin{bmatrix} 4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix}$

## Hint

Take the conjugate, real part, and imaginary part entry by entry, and use $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$ and $\operatorname{tr}(A) = a + d$.

## Solution

For $A = \begin{bmatrix} 4i & 2 - 3i \\ 2 + 3i & 1 \end{bmatrix}$:

$$\overline{A} = \begin{bmatrix} -4i & 2 + 3i \\ 2 - 3i & 1 \end{bmatrix}, \qquad \operatorname{Re}(A) = \begin{bmatrix} 0 & 2 \\ 2 & 1 \end{bmatrix}, \qquad \operatorname{Im}(A) = \begin{bmatrix} 4 & -3 \\ 3 & 0 \end{bmatrix}.$$

The determinant is

$$\det(A) = 4i \cdot 1 - (2 - 3i)(2 + 3i) = 4i - (4 + 9) = -13 + 4i,$$

and the trace is

$$\operatorname{tr}(A) = 4i + 1 = 1 + 4i.$$
