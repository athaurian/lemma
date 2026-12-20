---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q70.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 37-38, determine whether $A$ is invertible, and if so, find the inverse. [Hint: Solve $AX=I$ for $X$ by equating corresponding entries on the two sides.]
$$A=\begin{bmatrix}1&1&1\\1&0&0\\0&1&1\end{bmatrix}$$

## Hint

Try to reduce $A$ by row operations, or compute the determinant.

## Solution

The third row minus the first row is $\begin{bmatrix}-1&0&0\end{bmatrix}$, which is a nonzero multiple of the second row $\begin{bmatrix}1&0&0\end{bmatrix}$. Row operations therefore produce a row of zeros, so $A$ is not invertible. Equivalently, $\det(A)=0$.
