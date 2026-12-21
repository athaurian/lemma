---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 108
question_label: "4.10 Exercise 2"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q108.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 291 / book p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–4, determine whether the operators $T_1$ and $T_2$ commute, that is, whether $T_1 \circ T_2 = T_2 \circ T_1$.

(a) $T_1: \mathbb{R}^2 \to \mathbb{R}^2$ is the orthogonal projection onto the $x$-axis, and $T_2: \mathbb{R}^2 \to \mathbb{R}^2$ is the orthogonal projection onto the $y$-axis.

(b) $T_1: \mathbb{R}^2 \to \mathbb{R}^2$ is the rotation about the origin through an angle of $\pi/4$, and $T_2: \mathbb{R}^2 \to \mathbb{R}^2$ is the reflection about the $y$-axis.

## Hint

Multiply the standard matrices in both orders.

## Solution

**(a)** $A_1 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $A_2 = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$. Both products are the zero matrix:

$$A_1A_2 = A_2A_1 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}.$$

So $T_1$ and $T_2$ commute.

**(b)** $A_1 = \begin{bmatrix} \tfrac{\sqrt{2}}{2} & -\tfrac{\sqrt{2}}{2} \\ \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \end{bmatrix}$ and $A_2 = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$, so

$$A_1A_2 = \begin{bmatrix} -\tfrac{\sqrt{2}}{2} & -\tfrac{\sqrt{2}}{2} \\ -\tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \end{bmatrix}, \qquad A_2A_1 = \begin{bmatrix} -\tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \\ \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{2}}{2} \end{bmatrix}.$$

The products differ, so $T_1$ and $T_2$ do not commute.
