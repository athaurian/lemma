---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrices.

$$A=\begin{bmatrix}0&4&2\\1&-2&5\end{bmatrix},\quad B=\begin{bmatrix}2&-1\\4&0\\1&-1\end{bmatrix}$$

## Hint

The expansion has one term per column of $A$ (three terms here).

## Solution

$$AB=\begin{bmatrix}0\\1\end{bmatrix}\begin{bmatrix}2&-1\end{bmatrix}+\begin{bmatrix}4\\-2\end{bmatrix}\begin{bmatrix}4&0\end{bmatrix}+\begin{bmatrix}2\\5\end{bmatrix}\begin{bmatrix}1&-1\end{bmatrix}$$
$$=\begin{bmatrix}0&0\\2&-1\end{bmatrix}+\begin{bmatrix}16&0\\-8&0\end{bmatrix}+\begin{bmatrix}2&-2\\5&-5\end{bmatrix}=\begin{bmatrix}18&-2\\-1&-6\end{bmatrix}.$$
