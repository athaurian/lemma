---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, use Theorem 1.4.5 to compute the inverse of the matrix.
$$C=\begin{bmatrix}2&0\\0&3\end{bmatrix}$$

## Hint

A diagonal matrix is inverted by inverting each diagonal entry.

## Solution

$\det(C)=6\neq0$, so
$$C^{-1}=\frac{1}{6}\begin{bmatrix}3&0\\0&2\end{bmatrix}=\begin{bmatrix}\frac12&0\\0&\frac13\end{bmatrix}.$$
