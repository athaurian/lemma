---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 22
question_label: "4.7 Exercise 22"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \\ 1 & 1 \\ 2 & 0 \end{bmatrix}$. For the given vector $\mathbf{b}$, find the general form of all vectors $\mathbf{x}$ in $\mathbb{R}^2$ for which $T_A(\mathbf{x}) = \mathbf{b}$ if such vectors exist.

(a) $\mathbf{b} = (0, 0, 0, 0)$ (b) $\mathbf{b} = (1, 1, -1, -1)$ (c) $\mathbf{b} = (2, 0, 0, 2)$

## Hint

The system has four equations in two unknowns, so first check consistency, then solve the independent equations.

## Solution

$T_A(x_1, x_2) = (2x_1, x_2, x_1 + x_2, 2x_1)$.

**(a)** $\mathbf{b} = (0, 0, 0, 0)$ gives $2x_1 = 0$, $x_2 = 0$, $x_1 + x_2 = 0$, $2x_1 = 0$, hence $\mathbf{x} = (0, 0)$.

**(b)** $\mathbf{b} = (1, 1, -1, -1)$: the first two equations give $x_1 = \tfrac{1}{2}$ and $x_2 = 1$, but then $x_1 + x_2 = \tfrac{3}{2} \neq -1$. The system is inconsistent, so no such vectors exist.

**(c)** $\mathbf{b} = (2, 0, 0, 2)$: the first equation gives $x_1 = 1$ and the second $x_2 = 0$, but then $x_1 + x_2 = 1 \neq 0$. The system is inconsistent, so no such vectors exist.
