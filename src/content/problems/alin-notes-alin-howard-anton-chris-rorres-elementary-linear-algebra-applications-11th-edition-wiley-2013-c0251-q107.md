---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 107
question_label: "4.10 Exercise 1"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q107.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, determine whether the operators $T_1$ and $T_2$ commute, that is, whether $T_1 \circ T_2 = T_2 \circ T_1$.

(a) $T_1: \mathbb{R}^2 \to \mathbb{R}^2$ is the reflection about the line $y = x$, and $T_2: \mathbb{R}^2 \to \mathbb{R}^2$ is the orthogonal projection onto the $x$-axis.

(b) $T_1: \mathbb{R}^2 \to \mathbb{R}^2$ is the reflection about the $x$-axis, and $T_2: \mathbb{R}^2 \to \mathbb{R}^2$ is the reflection about the line $y = x$.

## Hint

Compose the standard matrices in both orders: $T_2 \circ T_1$ corresponds to $A_2A_1$ and $T_1 \circ T_2$ to $A_1A_2$.

## Solution

**(a)** $A_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and $A_2 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, so

$$A_1A_2 = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \qquad A_2A_1 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}.$$

The products differ, so $T_1$ and $T_2$ do not commute.

**(b)** $A_1 = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ and $A_2 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, so

$$A_1A_2 = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}, \qquad A_2A_1 = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}.$$

The products differ, so $T_1$ and $T_2$ do not commute.
