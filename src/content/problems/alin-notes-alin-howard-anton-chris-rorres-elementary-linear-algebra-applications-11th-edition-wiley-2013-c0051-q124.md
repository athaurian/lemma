---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q124.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, show that the matrices $A$ and $B$ are row equivalent by finding a sequence of elementary row operations that produces $B$ from $A$, and then use that result to find a matrix $C$ such that $CA=B$.
$$A=\begin{bmatrix}2&1&0\\-1&1&0\\3&0&-1\end{bmatrix},\quad B=\begin{bmatrix}6&9&4\\-5&-1&0\\-1&-2&-1\end{bmatrix}$$

## Hint

Both matrices reduce to the same reduced row echelon form. Track the row operations.

## Solution

Both $A$ and $B$ have reduced row echelon form
$$R=\begin{bmatrix}1&0&-\frac15\\0&1&\frac25\\0&0&0\end{bmatrix},$$
so they are row equivalent. One sequence of row operations that carries $A$ to $B$ is
$$R_2\leftarrow R_2-\tfrac89R_3,\quad R_1\leftarrow R_1-\tfrac49R_3,\quad R_3\leftarrow\tfrac19R_3,\quad R_3\leftarrow R_3-2R_1,\quad R_2\leftarrow R_2-2R_1,\quad R_1\leftarrow9R_1.$$
The product of the corresponding elementary matrices is
$$C=\begin{bmatrix}9&0&-4\\-2&1&0\\-2&0&1\end{bmatrix},$$
and indeed $CA=B$.
