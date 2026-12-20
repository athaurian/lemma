---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q49.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-18, use the given information to find $A$.
$$(I+2A)^{-1}=\begin{bmatrix}-1&2\\4&5\end{bmatrix}$$

## Hint

Invert the given matrix, subtract $I$, and divide by $2$.

## Solution

The given matrix has determinant $-5-8=-13$ and inverse
$$\begin{bmatrix}-1&2\\4&5\end{bmatrix}^{-1}=-\frac{1}{13}\begin{bmatrix}5&-2\\-4&-1\end{bmatrix}=\begin{bmatrix}-\frac{5}{13}&\frac{2}{13}\\\frac{4}{13}&\frac{1}{13}\end{bmatrix}.$$
Thus $I+2A=\begin{bmatrix}-\frac{5}{13}&\frac{2}{13}\\\frac{4}{13}&\frac{1}{13}\end{bmatrix}$, so
$$2A=\begin{bmatrix}-\frac{18}{13}&\frac{2}{13}\\\frac{4}{13}&-\frac{12}{13}\end{bmatrix},\quad A=\begin{bmatrix}-\frac{9}{13}&\frac{1}{13}\\\frac{2}{13}&-\frac{6}{13}\end{bmatrix}.$$
