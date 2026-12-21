---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q34.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 503 / book p. 489)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the matrices
$$\begin{bmatrix} 1 & 1 \\ -1 & 4 \end{bmatrix} \quad \text{and} \quad \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$$
are similar but that
$$\begin{bmatrix} 3 & 1 \\ -6 & -2 \end{bmatrix} \quad \text{and} \quad \begin{bmatrix} -1 & 2 \\ 1 & 0 \end{bmatrix}$$
are not.

## Hint

Matrices with the same distinct eigenvalues are similar. For the second pair compare traces or determinants.

## Solution

For
$$A = \begin{bmatrix} 1 & 1 \\ -1 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix},$$
both have trace $5$ and determinant $5$, hence the same characteristic polynomial $\lambda^2 - 5\lambda + 5$. Its eigenvalues $(5 \pm \sqrt{5})/2$ are distinct and real, so both matrices are diagonalizable, with the same diagonal form. Hence $A$ and $B$ are similar.

For
$$C = \begin{bmatrix} 3 & 1 \\ -6 & -2 \end{bmatrix}, \qquad D = \begin{bmatrix} -1 & 2 \\ 1 & 0 \end{bmatrix},$$
we have $\operatorname{tr}(C) = 1$ and $\operatorname{tr}(D) = -1$ (also $\det C = 0$ and $\det D = -2$). Trace and determinant are similarity invariants, so $C$ and $D$ are not similar.
