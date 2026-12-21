---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q151.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, determine whether the matrix transformation $T_A : \mathbb{R}^3 \to \mathbb{R}^3$ is an isomorphism.

12. $A = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 0 & 2 \\ -1 & 1 & 0 \end{bmatrix}$

## Hint

$T_A$ is an isomorphism exactly when $\det A \ne 0$. Look for a row relation before computing.

## Solution

The third row is the negative of the first row:
$$(-1, 1, 0) = -(1, -1, 0).$$
Hence the rows are linearly dependent and $\det A = 0$. Concretely, expanding along the second row gives
$$\det A = -2\begin{vmatrix} 1 & -1 \\ -1 & 1 \end{vmatrix} = -2(1 - 1) = 0.$$
So $A$ is not invertible and $T_A$ is not an isomorphism. Its kernel is nontrivial: $A(1,1,0)^T = (0,0,0)^T$.
