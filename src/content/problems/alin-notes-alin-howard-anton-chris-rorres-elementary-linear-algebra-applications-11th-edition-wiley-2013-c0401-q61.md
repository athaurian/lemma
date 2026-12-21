---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex71"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q61.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 421 / book p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

4. In each part of Exercises 1-4, determine whether the matrix is orthogonal, and if so find its inverse.
(a) $\begin{bmatrix} \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{5}{6} & \frac{1}{6} & \frac{1}{6} \\ \frac{1}{2} & \frac{1}{6} & \frac{1}{6} & -\frac{5}{6} \\ \frac{1}{2} & \frac{1}{6} & -\frac{5}{6} & \frac{1}{6} \end{bmatrix}$
(b) $\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & \frac{1}{\sqrt{3}} & -\frac{1}{2} & 0 \\ 0 & \frac{1}{\sqrt{3}} & 0 & 1 \\ 0 & \frac{1}{\sqrt{3}} & \frac{1}{2} & 0 \end{bmatrix}$

## Hint

Check whether every row (or column) has norm 1 and whether distinct rows are orthogonal.

## Solution

(a) Orthogonal. Every row has norm 1, for example $\frac{1}{4} + \frac{25}{36} + \frac{1}{36} + \frac{1}{36} = 1$ for the second row, and distinct rows are orthogonal, for example the first and second rows have dot product $\frac{1}{4} - \frac{5}{12} + \frac{1}{12} + \frac{1}{12} = 0$. Hence
$$A^{-1} = A^T = \begin{bmatrix} \frac{1}{2} & \frac{1}{2} & \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & -\frac{5}{6} & \frac{1}{6} & \frac{1}{6} \\ \frac{1}{2} & \frac{1}{6} & \frac{1}{6} & -\frac{5}{6} \\ \frac{1}{2} & \frac{1}{6} & -\frac{5}{6} & \frac{1}{6} \end{bmatrix}.$$
(b) Not orthogonal. The third row $(0, 1/\sqrt{3}, 0, 1)$ has norm $\sqrt{4/3} \neq 1$, and the second and fourth rows have dot product $\frac{1}{3} + 0 - \frac{1}{4} + 0 = \frac{1}{12} \neq 0$.
