---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

How many $3\times3$ matrices $A$ can you find for which the equation is satisfied for all choices of $x$, $y$, and $z$?
$$A\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}x+y\\x-y\\0\end{bmatrix}$$

## Hint

Test the equation on the standard basis vectors to force each column of $A$.

## Solution

Taking $\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1\\0\\0\end{bmatrix},\begin{bmatrix}0\\1\\0\end{bmatrix},\begin{bmatrix}0\\0\\1\end{bmatrix}$ gives the three columns of $A$:
$$A=\begin{bmatrix}1&1&0\\1&-1&0\\0&0&0\end{bmatrix}.$$
Conversely this matrix produces $\begin{bmatrix}x+y\\x-y\\0\end{bmatrix}$ for every $x,y,z$. So there is exactly one such matrix.
