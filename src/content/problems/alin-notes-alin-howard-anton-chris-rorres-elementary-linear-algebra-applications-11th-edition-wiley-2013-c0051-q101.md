---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q101.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 73 / book p. 59)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-8, use the following matrices and find an elementary matrix $E$ that satisfies the stated equation.
$$A=\begin{bmatrix}3&4&1\\2&-7&-1\\8&1&5\end{bmatrix},\quad B=\begin{bmatrix}8&1&5\\2&-7&-1\\3&4&1\end{bmatrix}$$
$$C=\begin{bmatrix}3&4&1\\2&-7&-1\\2&-7&3\end{bmatrix},\quad D=\begin{bmatrix}8&1&5\\-6&21&3\\3&4&1\end{bmatrix}$$
$$F=\begin{bmatrix}8&1&5\\8&1&1\\3&4&1\end{bmatrix}$$

(a) $EA=B$
(b) $EB=A$
(c) $EA=C$
(d) $EC=A$

## Hint

Each equation asks for the single row operation that turns the first matrix into the second.

## Solution

(a) Interchange rows 1 and 3 of $A$: $E=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}$.

(b) The same interchange: $E=\begin{bmatrix}0&0&1\\0&1&0\\1&0&0\end{bmatrix}$.

(c) Add $-2$ times row 1 to row 3 of $A$: $E=\begin{bmatrix}1&0&0\\0&1&0\\-2&0&1\end{bmatrix}$.

(d) Add $2$ times row 1 to row 3 of $C$: $E=\begin{bmatrix}1&0&0\\0&1&0\\2&0&1\end{bmatrix}$.
