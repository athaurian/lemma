---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 63 / book p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, verify that the following matrices and scalars satisfy the stated properties of Theorem 1.4.1.

$$A=\begin{bmatrix}3&-1\\2&4\end{bmatrix},\quad B=\begin{bmatrix}0&2\\1&-4\end{bmatrix},\quad C=\begin{bmatrix}4&1\\-3&-2\end{bmatrix},\quad a=4,\quad b=-7$$

(a) The associative law for matrix addition.
(b) The associative law for matrix multiplication.
(c) The left distributive law.
(d) $(a+b)C=aC+bC$

## Hint

Compute both sides of each identity with the given matrices.

## Solution

(a) $A+(B+C)=\begin{bmatrix}7&2\\0&-2\end{bmatrix}=(A+B)+C$.

(b) $(AB)C=\begin{bmatrix}-34&-21\\52&28\end{bmatrix}=A(BC)$.

(c) $A(B+C)=\begin{bmatrix}14&15\\0&-18\end{bmatrix}=AB+AC$.

(d) $(a+b)C=-3\begin{bmatrix}4&1\\-3&-2\end{bmatrix}=\begin{bmatrix}-12&-3\\9&6\end{bmatrix}=4C-7C$.
