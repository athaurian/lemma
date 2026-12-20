---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Find all values of $k$, if any, that satisfy the equation.
$$\begin{bmatrix}2&2&k\end{bmatrix}\begin{bmatrix}1&2&0\\2&0&3\\0&3&1\end{bmatrix}\begin{bmatrix}2\\2\\k\end{bmatrix}=0$$

## Hint

Multiply the two vectors and the matrix to obtain a quadratic in $k$, factor it, and solve.

## Solution

The middle product is
$$\begin{bmatrix}1&2&0\\2&0&3\\0&3&1\end{bmatrix}\begin{bmatrix}2\\2\\k\end{bmatrix}=\begin{bmatrix}6\\4+3k\\6+k\end{bmatrix}.$$
Then
$$\begin{bmatrix}2&2&k\end{bmatrix}\begin{bmatrix}6\\4+3k\\6+k\end{bmatrix}=12+8+6k+6k+k^2=k^2+12k+20=(k+10)(k+2).$$
Thus $k=-10$ or $k=-2$.
