---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 77
question_label: "5"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, determine whether the matrices are linearly independent or dependent.

(a) $\begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}$, $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 \\ 2 & 1 \end{bmatrix}$ in $M_{22}$

(b) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$ in $M_{23}$

## Hint

Flatten each matrix into a coordinate vector and test the resulting set in $\mathbb{R}^4$ or $\mathbb{R}^6$.

## Solution

(a) The coordinate vectors $(1, 0, 1, 2)$, $(1, 2, 2, 1)$, $(0, 1, 2, 1)$ in $\mathbb{R}^4$ are linearly independent: the equation $c_1(1, 0, 1, 2) + c_2(1, 2, 2, 1) + c_3(0, 1, 2, 1) = \mathbf{0}$ gives $c_1 = c_2 = c_3 = 0$.

(b) The coordinate vectors are $(1, 0, 0, 0, 0, 0)$, $(0, 0, 1, 0, 0, 0)$, $(0, 0, 0, 0, 1, 0)$. Each has a 1 in a position where the others have 0, so the only combination giving $\mathbf{0}$ is the trivial one. They are linearly independent.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 5. (a) Linearly independent (b) Linearly independent
