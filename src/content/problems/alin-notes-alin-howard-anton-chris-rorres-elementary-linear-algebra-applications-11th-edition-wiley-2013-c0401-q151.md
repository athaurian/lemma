---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q151.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, show that the matrix $A$ is positive definite first by using Theorem 7.3.2 and then by using Theorem 7.3.4.

26. (a) $A = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$
(b) $A = \begin{bmatrix} 3 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix}$

## Hint

Compute the eigenvalues and the leading principal minors.

## Solution

(a) The eigenvalues of $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ are $3$ and $1$, both positive. The principal minors are $2 > 0$ and $\begin{vmatrix} 2 & 1 \\ 1 & 2 \end{vmatrix} = 3 > 0$. Both criteria confirm positive definiteness.

(b) The eigenvalues are $4$, $3$ and $1$, all positive. The principal minors are $3 > 0$, $\begin{vmatrix} 3 & -1 \\ -1 & 2 \end{vmatrix} = 5 > 0$, and $\det A = 12 > 0$. Both criteria confirm positive definiteness.
