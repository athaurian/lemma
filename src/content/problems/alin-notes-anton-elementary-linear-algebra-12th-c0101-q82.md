---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A : R^2 \to R^2$ be multiplication by
$$A = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}.$$

(a) What is the geometric effect of applying this transformation to a vector $\mathbf{x}$ in $R^2$?
(b) Express the operator $T_A$ as a composition of two linear operators on $R^2$.

## Hint

See what $A$ does to $(1,0)$ and $(0,1)$, or note what it does to a general $(x,y)$.

## Solution

(a) $A\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -y \\ -x \end{bmatrix}$, so $T_A$ reflects each vector about the line $y = -x$.

(b) One decomposition is $A = F_xR_{90^{\circ}}$, where $R_{90^{\circ}} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ rotates by $90^{\circ}$ and $F_x = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ reflects about the $x$-axis:
$$\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}.$$
Equivalently, $A = R_{180^{\circ}}F_{y=x}$, a reflection about $y = x$ followed by a rotation of $180^{\circ}$.
