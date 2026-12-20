---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q102"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q102.py"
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

(a) $EB=D$
(b) $ED=B$
(c) $EB=F$
(d) $EF=B$

## Hint

Each equation asks for the single row operation that turns the first matrix into the second.

## Solution

(a) Multiply row 2 of $B$ by $-3$: $E=\begin{bmatrix}1&0&0\\0&-3&0\\0&0&1\end{bmatrix}$.

(b) Multiply row 2 of $D$ by $-\frac13$: $E=\begin{bmatrix}1&0&0\\0&-\frac13&0\\0&0&1\end{bmatrix}$.

(c) Add $2$ times row 3 to row 2 of $B$: $E=\begin{bmatrix}1&0&0\\0&1&2\\0&0&1\end{bmatrix}$.

(d) Add $-2$ times row 3 to row 2 of $F$: $E=\begin{bmatrix}1&0&0\\0&1&-2\\0&0&1\end{bmatrix}$.
