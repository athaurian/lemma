---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-8, use Theorem 1.4.5 to compute the inverse of the matrix.
$$D=\begin{bmatrix}6&4\\-2&-1\end{bmatrix}$$

## Hint

For a $2\times2$ matrix, $A^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$.

## Solution

$\det(D)=6\cdot(-1)-4\cdot(-2)=2\neq0$, so
$$D^{-1}=\frac{1}{2}\begin{bmatrix}-1&-4\\2&6\end{bmatrix}=\begin{bmatrix}-\frac12&-2\\1&3\end{bmatrix}.$$
