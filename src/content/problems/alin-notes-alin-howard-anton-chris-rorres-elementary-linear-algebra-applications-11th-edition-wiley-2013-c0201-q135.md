---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q135"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 135
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 220)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, let $T_A: \mathbb{R}^3 \to \mathbb{R}^3$ be multiplication by $A$, and let $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ be the standard basis for $\mathbb{R}^3$. Determine whether the set $\{T_A(\mathbf{e}_1), T_A(\mathbf{e}_2), T_A(\mathbf{e}_3)\}$ is linearly independent in $\mathbb{R}^2$.

(a) $A = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & -3 \\ -1 & 2 & 0 \end{bmatrix}$

(b) $A = \begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & 1 \\ -1 & 2 & 1 \end{bmatrix}$

## Hint

The images of the standard basis vectors are exactly the columns of $A$. Check the rank of $A$.

## Solution

(a) $T_A(\mathbf{e}_1), T_A(\mathbf{e}_2), T_A(\mathbf{e}_3)$ are the columns $(1, 0, -1)$, $(1, 1, 2)$, $(1, -3, 0)$ of $A$. They are linearly independent, since the determinant of $A$ is nonzero.

(b) The columns are $(1, 0, -1)$, $(1, 1, 2)$, $(2, 1, 1)$, and the third is the sum of the first two: $(2, 1, 1) = (1, 0, -1) + (1, 1, 2)$. The set is linearly dependent.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 21. (a) Linearly independent (b) Linearly dependent
