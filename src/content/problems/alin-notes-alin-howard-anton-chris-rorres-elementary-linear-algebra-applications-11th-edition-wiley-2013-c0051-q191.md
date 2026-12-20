---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q191.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Verify Theorem 1.7.1(b) for the matrix product $AB$ and Theorem 1.7.1(d) for the matrix $A$, where
$$A=\begin{bmatrix}-1&2&5\\0&1&3\\0&0&-4\end{bmatrix},\quad B=\begin{bmatrix}2&-8&0\\0&2&1\\0&0&3\end{bmatrix}$$

## Hint

Compute $AB$ and $A^{-1}$ and check that they are upper triangular.

## Solution

$$AB=\begin{bmatrix}-2&12&17\\0&2&10\\0&0&-12\end{bmatrix},$$
which is upper triangular, confirming part (b). Also
$$A^{-1}=\begin{bmatrix}-1&2&\frac{1}{4}\\0&1&\frac34\\0&0&-\frac14\end{bmatrix},$$
which is upper triangular, confirming part (d) of Theorem 1.7.1.
