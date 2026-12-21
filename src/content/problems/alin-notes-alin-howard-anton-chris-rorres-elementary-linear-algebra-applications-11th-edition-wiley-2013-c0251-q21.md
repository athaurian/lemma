---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 21
question_label: "4.7 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & -1 & 4 \end{bmatrix}$. For the given vector $\mathbf{b}$, find the general form of all vectors $\mathbf{x}$ in $\mathbb{R}^3$ for which $T_A(\mathbf{x}) = \mathbf{b}$ if such vectors exist.

(a) $\mathbf{b} = (0, 0)$ (b) $\mathbf{b} = (1, 3)$ (c) $\mathbf{b} = (-1, 1)$

## Hint

Solve $A\mathbf{x} = \mathbf{b}$ by eliminating $x_1$ and $x_2$ in favor of the free variable $x_3$, and check consistency first.

## Solution

The system is
$$\begin{aligned} x_1 + 2x_2 &= b_1 \\ x_1 - x_2 + 4x_3 &= b_2 \end{aligned}$$
Subtracting gives $-3x_2 + 4x_3 = b_2 - b_1$, so $x_2 = \tfrac{4x_3 - (b_2 - b_1)}{3}$ and $x_1 = b_1 - 2x_2$. With $x_3 = s$:

**(a)** $\mathbf{b} = (0, 0)$: $\mathbf{x} = \left(-\tfrac{8}{3}s,\ \tfrac{4}{3}s,\ s\right) = t(-8, 4, 3)$ with $s = 3t$.

**(b)** $\mathbf{b} = (1, 3)$: $\mathbf{x} = \left(\tfrac{7}{3} - \tfrac{8}{3}s,\ -\tfrac{2}{3} + \tfrac{4}{3}s,\ s\right)$.

**(c)** $\mathbf{b} = (-1, 1)$: $\mathbf{x} = \left(\tfrac{1}{3} - \tfrac{8}{3}s,\ -\tfrac{2}{3} + \tfrac{4}{3}s,\ s\right)$.

In every case the system is consistent, since $A$ has rank 2 and each $[A \mid \mathbf{b}]$ also has rank 2.
