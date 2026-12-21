---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 140
question_label: "4.8 Exercise 21"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q140.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, let $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & -1 & 4 \end{bmatrix}$. For the given vector $\mathbf{b}$, find the general form of all vectors $\mathbf{x}$ in $\mathbb{R}^3$ for which $T_A(\mathbf{x}) = \mathbf{b}$ if such vectors exist.

a. $\mathbf{b} = (0, 0)$

b. $\mathbf{b} = (1, 3)$

c. $\mathbf{b} = (-1, 1)$

## Hint

Solve $A\mathbf{x} = \mathbf{b}$. The null space of $A$ is spanned by $(-8, 4, 3)$.

## Solution

The homogeneous system $A\mathbf{x} = \mathbf{0}$ has the solution $\mathbf{x} = t(-8, 4, 3)$.

**a.** $\mathbf{b} = (0,0)$: the solution is $t(-8, 4, 3)$.

**b.** $\mathbf{b} = (1,3)$: the particular solution $(-3, 2, 2)$ works, so the general solution is
$$\mathbf{x} = (-3, 2, 2) + t(-8, 4, 3).$$

**c.** $\mathbf{b} = (-1,1)$: the particular solution $(-5, 2, 2)$ works, so the general solution is
$$\mathbf{x} = (-5, 2, 2) + t(-8, 4, 3).$$
