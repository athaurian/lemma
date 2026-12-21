---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 32
question_label: "6 Supplementary Exercise 4"
points: null
language: "en"
topics:
  - "linear-systems"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 411 / book p. 397)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. Let $A\mathbf{x} = 0$ be a system of $m$ equations in $n$ unknowns. Show that
$$\mathbf{x} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}$$
is a solution of this system if and only if $\mathbf{x} = (x_1, x_2, \ldots, x_n)$ is orthogonal to every row vector of $A$ with respect to the Euclidean inner product on $R^n$.

## Hint

The $i$th entry of $A\mathbf{x}$ is the dot product of the $i$th row of $A$ with $\mathbf{x}$.

## Solution

Let $\mathbf{r}_1, \ldots, \mathbf{r}_m$ be the row vectors of $A$. Then
$$A\mathbf{x} = \begin{bmatrix} \mathbf{r}_1 \cdot \mathbf{x} \\ \mathbf{r}_2 \cdot \mathbf{x} \\ \vdots \\ \mathbf{r}_m \cdot \mathbf{x} \end{bmatrix}.$$
Thus $A\mathbf{x} = 0$ if and only if $\mathbf{r}_i \cdot \mathbf{x} = 0$ for every $i$, that is, if and only if $\mathbf{x}$ is orthogonal (with respect to the Euclidean inner product) to every row vector of $A$.
