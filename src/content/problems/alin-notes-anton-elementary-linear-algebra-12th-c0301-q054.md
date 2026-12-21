---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q054"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 54
question_label: "Chapter 4 Supplementary Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be an $n \times n$ matrix, and let $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_n$ be linearly independent vectors in $\mathbb{R}^n$ expressed as $n \times 1$ matrices. What must be true about $A$ for $A\mathbf{v}_1, A\mathbf{v}_2, \ldots, A\mathbf{v}_n$ to be linearly independent?

## Hint

The vectors $\mathbf{v}_1, \ldots, \mathbf{v}_n$ form a basis of $\mathbb{R}^n$. Consider what a nonzero vector in the kernel of $A$ would do to a dependence among the images.

## Solution

$A$ must be invertible.

Since $\mathbf{v}_1, \ldots, \mathbf{v}_n$ are $n$ linearly independent vectors in $\mathbb{R}^n$, they form a basis of $\mathbb{R}^n$.

If $A$ is invertible, then $c_1A\mathbf{v}_1 + \cdots + c_nA\mathbf{v}_n = A(c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n) = \mathbf{0}$ implies $c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n = \mathbf{0}$ (apply $A^{-1}$), hence all $c_i = 0$. So the images are linearly independent.

Conversely, suppose $A$ is not invertible. Then $A\mathbf{x} = \mathbf{0}$ has a nonzero solution $\mathbf{x}$. Writing $\mathbf{x} = c_1\mathbf{v}_1 + \cdots + c_n\mathbf{v}_n$ in the basis, at least one $c_i$ is nonzero, and
$$c_1A\mathbf{v}_1 + \cdots + c_nA\mathbf{v}_n = A\mathbf{x} = \mathbf{0},$$
so the images are linearly dependent. Therefore invertibility of $A$ is exactly the required condition.
