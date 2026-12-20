---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q185.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 87 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find all values of $x$ for which $A$ is invertible.
$$A=\begin{bmatrix}x-1&x^2&x^4\\0&x+2&x^3\\0&0&x-4\end{bmatrix}$$

## Hint

The matrix is upper triangular, so its determinant is the product of the diagonal entries.

## Solution

$\det A=(x-1)(x+2)(x-4)$, so $A$ is invertible exactly for $x\neq1,\ x\neq-2,\ x\neq4$.
