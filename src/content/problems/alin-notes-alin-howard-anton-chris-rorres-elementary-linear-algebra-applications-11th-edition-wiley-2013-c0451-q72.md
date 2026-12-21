---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

6. $T : M_{22} \to \mathbb{R}$, where
(a) $T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = 3a - 4b + c - d$
(b) $T\begin{bmatrix} a & b \\ c & d \end{bmatrix} = a^2 + b^2$

## Hint

In (a) the map is a linear functional built from the four entries. In (b) look for a failure of homogeneity.

## Solution

(a) Linear, since it is a linear combination of the entries. The kernel is the set of matrices with $3a - 4b + c - d = 0$. Solving for $d$ gives $d = 3a - 4b + c$, so the kernel has dimension $3$ with basis
$$\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}, \quad \begin{bmatrix} 0 & 1 \\ 0 & -4 \end{bmatrix}, \quad \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}.$$

(b) Not linear. For $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ we have $T(A) = 1$, but $T(2A) = T\begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix} = 4 \ne 2 = 2T(A)$. Since $T$ is not linear, it has no kernel in the sense of the exercise.
