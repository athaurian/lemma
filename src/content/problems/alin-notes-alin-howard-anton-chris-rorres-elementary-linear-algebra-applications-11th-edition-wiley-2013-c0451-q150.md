---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q150.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, determine whether the matrix transformation $T_A : \mathbb{R}^3 \to \mathbb{R}^3$ is an isomorphism.

11. $A = \begin{bmatrix} 0 & 1 & -1 \\ 1 & 0 & 2 \\ -1 & 1 & 0 \end{bmatrix}$

## Hint

$T_A$ is an isomorphism exactly when $A$ is invertible, that is, when $\det A \ne 0$.

## Solution

Compute the determinant by cofactor expansion along the first row:
$$\det A = 0\begin{vmatrix} 0 & 2 \\ 1 & 0 \end{vmatrix} - 1\begin{vmatrix} 1 & 2 \\ -1 & 0 \end{vmatrix} + (-1)\begin{vmatrix} 1 & 0 \\ -1 & 1 \end{vmatrix} = 0 - (0 + 2) - (1 - 0) = -3.$$
Since $\det A = -3 \ne 0$, $A$ is invertible and $T_A$ is an isomorphism.
