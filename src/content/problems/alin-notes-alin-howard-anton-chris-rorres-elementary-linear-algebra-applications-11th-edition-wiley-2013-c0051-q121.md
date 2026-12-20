---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q121.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-26, express the matrix and its inverse as products of elementary matrices.
$$\begin{bmatrix}1&0&-2\\0&4&3\\0&0&1\end{bmatrix}$$

## Hint

Reduce the matrix to the identity while recording each elementary row operation.

## Solution

Row reduction gives $E_3E_2E_1\begin{bmatrix}1&0&-2\\0&4&3\\0&0&1\end{bmatrix}=I$ with
$$E_1=\begin{bmatrix}1&0&0\\0&\frac14&0\\0&0&1\end{bmatrix},\quad E_2=\begin{bmatrix}1&0&2\\0&1&0\\0&0&1\end{bmatrix},\quad E_3=\begin{bmatrix}1&0&0\\0&1&-\frac34\\0&0&1\end{bmatrix}.$$
Hence
$$\begin{bmatrix}1&0&-2\\0&4&3\\0&0&1\end{bmatrix}^{-1}=E_3E_2E_1=\begin{bmatrix}1&0&0\\0&1&-\frac34\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&2\\0&1&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&0\\0&\frac14&0\\0&0&1\end{bmatrix},$$
and
$$\begin{bmatrix}1&0&-2\\0&4&3\\0&0&1\end{bmatrix}=E_1^{-1}E_2^{-1}E_3^{-1}=\begin{bmatrix}1&0&0\\0&4&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&-2\\0&1&0\\0&0&1\end{bmatrix}\begin{bmatrix}1&0&0\\0&1&\frac34\\0&0&1\end{bmatrix}.$$
