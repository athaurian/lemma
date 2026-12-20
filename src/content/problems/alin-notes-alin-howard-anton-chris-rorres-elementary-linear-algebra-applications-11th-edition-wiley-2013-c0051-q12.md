---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrices.

$$A=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix},\quad B=\begin{bmatrix}1&2\\3&4\\5&6\end{bmatrix}$$

## Hint

The expansion has one term per column of $A$ (three terms here).

## Solution

$$AB=\begin{bmatrix}1\\4\end{bmatrix}\begin{bmatrix}1&2\end{bmatrix}+\begin{bmatrix}2\\5\end{bmatrix}\begin{bmatrix}3&4\end{bmatrix}+\begin{bmatrix}3\\6\end{bmatrix}\begin{bmatrix}5&6\end{bmatrix}$$
$$=\begin{bmatrix}1&2\\4&8\end{bmatrix}+\begin{bmatrix}6&8\\15&20\end{bmatrix}+\begin{bmatrix}15&18\\30&36\end{bmatrix}=\begin{bmatrix}22&28\\49&64\end{bmatrix}.$$
