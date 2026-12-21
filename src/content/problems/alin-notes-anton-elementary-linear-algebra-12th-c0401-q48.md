---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 6 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 48
question_label: "6 Supplementary Exercise 20"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q48.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 412 / book p. 398)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

20. Let $W$ be the intersection of the planes
$$x + y + z = 0 \quad \text{and} \quad x - y + z = 0$$
in $R^3$. Find an equation for $W^\perp$.

## Hint

$W$ is the null space of the coefficient matrix, so $W^\perp$ is its row space. Find a direction vector for the line $W$ and take its orthogonal complement.

## Solution

The two planes are the rows of
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -1 & 1 \end{bmatrix},$$
and $W$ is the null space of $A$. Solving $x + y + z = 0$ and $x - y + z = 0$ gives $y = 0$ and $x = -z$, so
$$W = \{(t, 0, -t) : t \in \mathbb{R}\} = \operatorname{span}\{(1, 0, -1)\}.$$
Then
$$W^\perp = \{(x, y, z) : (x, y, z)\cdot(1, 0, -1) = 0\} = \{(x, y, z) : x - z = 0\}.$$
An equation for $W^\perp$ is therefore
$$x - z = 0 \quad \text{(that is, } x = z\text{)}.$$
Equivalently $W^\perp$ is the row space of $A$, spanned by $(1,1,1)$ and $(1,-1,1)$, which is the plane $y = 0$ rotated to $x = z$, and indeed every vector with $x = z$ is orthogonal to $(1,0,-1)$.
