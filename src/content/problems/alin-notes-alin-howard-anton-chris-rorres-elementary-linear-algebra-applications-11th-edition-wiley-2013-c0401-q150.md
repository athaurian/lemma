---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q150.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, show that the matrix $A$ is positive definite first by using Theorem 7.3.2 and then by using Theorem 7.3.4.

25. (a) $A = \begin{bmatrix} 5 & -2 \\ -2 & 5 \end{bmatrix}$
(b) $A = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & 0 \\ 0 & 0 & 5 \end{bmatrix}$

## Hint

Theorem 7.3.2 uses the eigenvalues, Theorem 7.3.4 uses the determinants of the leading principal submatrices.

## Solution

(a) The eigenvalues of $\begin{bmatrix} 5 & -2 \\ -2 & 5 \end{bmatrix}$ are $7$ and $3$, both positive, so the matrix is positive definite by Theorem 7.3.2. The principal minors are $|5| = 5 > 0$ and $\begin{vmatrix} 5 & -2 \\ -2 & 5 \end{vmatrix} = 21 > 0$, so it is positive definite by Theorem 7.3.4 as well.

(b) The eigenvalues are $3$, $1$ and $5$, all positive. The principal minors are $2 > 0$, $\begin{vmatrix} 2 & -1 \\ -1 & 2 \end{vmatrix} = 3 > 0$, and $\det A = 3\cdot 5 = 15 > 0$. Both criteria confirm positive definiteness.
