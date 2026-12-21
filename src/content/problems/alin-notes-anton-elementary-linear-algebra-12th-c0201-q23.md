---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-anton-12e-es34"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 204)"
rubric_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 581, Answers to Exercises)"
has_diagram: false
---

## Problem

(a) Let $\mathbf{x} = \mathbf{x}_0 + t\mathbf{v}$ be a line in $\mathbb{R}^n$ and let $T_A: \mathbb{R}^n \to \mathbb{R}^n$ be an invertible matrix operator on $\mathbb{R}^n$. Show that the image of a line under multiplication by $A$ is itself a line.

(b) Let $T_A: \mathbb{R}^2 \to \mathbb{R}^2$ be multiplication by the matrix
$$A = \begin{bmatrix} 2 & 1 \\ 3 & -4 \end{bmatrix}$$
Find vector and parametric equations for the image under multiplication by $A$ of the line $\mathbf{x} = (1, 3) + t(2, -1)$.

## Hint

For (a), multiply the line equation by $A$ and use the invertibility of $A$ to show the direction vector stays nonzero. For (b), compute $A\mathbf{x}_0$ and $A\mathbf{v}$.

## Solution

(a) The image is $A(\mathbf{x}_0 + t\mathbf{v}) = A\mathbf{x}_0 + tA\mathbf{v}$. Since $A$ is invertible and $\mathbf{v} \neq \mathbf{0}$, we have $A\mathbf{v} \neq \mathbf{0}$: if $A\mathbf{v} = \mathbf{0}$, then $\mathbf{v} = A^{-1}\mathbf{0} = \mathbf{0}$, a contradiction. Thus the image is the line through $A\mathbf{x}_0$ with nonzero direction $A\mathbf{v}$.

(b) $A(1, 3) = (2 + 3, 3 - 12) = (5, -9)$ and $A(2, -1) = (4 - 1, 6 + 4) = (3, 10)$. The image is
$$\mathbf{x} = (5, -9) + t(3, 10),$$
that is, $x = 5 + 3t$ and $y = -9 + 10t$.

## Rubric Notes

Official answer (Answers to Exercises, p. A23), part (b): $\mathbf{x} = (5, -9) + t(3, 10)$; $x = 5 + 3t$, $y = -9 + 10t$
