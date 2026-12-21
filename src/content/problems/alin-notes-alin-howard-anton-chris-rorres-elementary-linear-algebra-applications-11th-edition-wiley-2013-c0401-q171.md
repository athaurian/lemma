---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q171"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q171.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 + z^2 = 1$ and determine the values of $x$, $y$, and $z$ at which the maximum and minimum occur.

6. $2x^2 + y^2 + z^2 + 2xy + 2xz$

## Hint

The matrix is $\begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$ with eigenvalues 3, 1, 0.

## Solution

The matrix is $A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$ with eigenvalues $3$, $1$ and $0$, and corresponding eigenvectors $(2,1,1)$, $(0,-1,1)$ and $(-1,1,1)$.

Hence the maximum is $3$, attained at $\pm\frac{1}{\sqrt{6}}(2,1,1)$, and the minimum is $0$, attained at $\pm\frac{1}{\sqrt{3}}(-1,1,1)$.
