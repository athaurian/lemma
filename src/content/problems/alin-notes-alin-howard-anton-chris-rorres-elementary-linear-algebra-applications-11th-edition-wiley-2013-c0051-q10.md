---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17-20, use the column-row expansion of $AB$ to express this product as a sum of matrices.

$$A=\begin{bmatrix}4&-3\\2&-1\end{bmatrix},\quad B=\begin{bmatrix}0&1&2\\-2&3&1\end{bmatrix}$$

## Hint

Write $AB$ as $\text{col}_1(A)\text{row}_1(B)+\text{col}_2(A)\text{row}_2(B)$.

## Solution

$$AB=\begin{bmatrix}4\\2\end{bmatrix}\begin{bmatrix}0&1&2\end{bmatrix}+\begin{bmatrix}-3\\-1\end{bmatrix}\begin{bmatrix}-2&3&1\end{bmatrix}$$
$$=\begin{bmatrix}0&4&8\\0&2&4\end{bmatrix}+\begin{bmatrix}6&-9&-3\\2&-3&-1\end{bmatrix}=\begin{bmatrix}6&-5&5\\2&-1&3\end{bmatrix}.$$
