---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if
$$A=\begin{bmatrix}1&0&0\\0&1&0\\a&b&c\end{bmatrix}$$
is an elementary matrix, then at least one entry in the third row must be zero.

## Hint

List the three types of row operation and see what each can do to the third row of $I_3$.

## Solution

An elementary matrix is obtained from $I_3$ by one row operation. If the operation does not involve row 3, then the third row stays $\begin{bmatrix}0&0&1\end{bmatrix}$, so $a=b=0$. If row 3 is multiplied by a nonzero constant, it becomes $\begin{bmatrix}0&0&c\end{bmatrix}$, so $a=b=0$. If two rows are interchanged and one is row 3, the third row becomes $\begin{bmatrix}1&0&0\end{bmatrix}$ or $\begin{bmatrix}0&1&0\end{bmatrix}$, with at least one zero. If a multiple of another row is added to row 3, the third row is $\begin{bmatrix}k&0&1\end{bmatrix}$ or $\begin{bmatrix}0&k&1\end{bmatrix}$, again with a zero. In every case at least one of $a,b,c$ is zero.
