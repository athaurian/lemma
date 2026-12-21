---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-24, classify the quadratic form as positive definite, negative definite, indefinite,
positive semidefinite, or negative semidefinite.

21. $(x_1 - x_2)^2$

## Hint

Expand and note the square is never negative.

## Solution

$(x_1-x_2)^2 = x_1^2 - 2x_1x_2 + x_2^2$, so the matrix is $\begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$ with eigenvalues $2$ and $0$. The form is nonnegative and vanishes for nonzero $\mathbf{x}$ with $x_1 = x_2$, so it is positive semidefinite (not definite).
