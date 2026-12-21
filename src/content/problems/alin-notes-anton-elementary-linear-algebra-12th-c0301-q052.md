---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q052"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 52
question_label: "Chapter 4 Supplementary Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $W$ be the space spanned by $f = \sin x$ and $g = \cos x$.

a. Show that for any value of $\theta$, $f_1 = \sin(x + \theta)$ and $g_1 = \cos(x + \theta)$ are vectors in $W$.

b. Show that $f_1$ and $g_1$ form a basis for $W$.

## Hint

Use the addition formulas for sine and cosine, then compare the coefficient matrix of $f_1$ and $g_1$ relative to $f$ and $g$.

## Solution

**a.** The addition formulas give
$$f_1 = \sin(x + \theta) = \cos\theta \sin x + \sin\theta \cos x = \cos\theta\, f + \sin\theta\, g,$$
$$g_1 = \cos(x + \theta) = \cos\theta \cos x - \sin\theta \sin x = -\sin\theta\, f + \cos\theta\, g.$$
Both are linear combinations of $f$ and $g$, so both lie in $W$.

**b.** The functions $f = \sin x$ and $g = \cos x$ are linearly independent (neither is a constant multiple of the other), so $\dim W = 2$. Relative to the ordered basis $\{f, g\}$ the coordinate vectors of $f_1$ and $g_1$ are
$$(f_1)_S = \begin{bmatrix} \cos\theta \\ \sin\theta \end{bmatrix}, \qquad (g_1)_S = \begin{bmatrix} -\sin\theta \\ \cos\theta \end{bmatrix}.$$
The matrix with these columns has determinant $\cos^2\theta + \sin^2\theta = 1 \neq 0$, so $f_1$ and $g_1$ are linearly independent. Two linearly independent vectors in the two-dimensional space $W$ form a basis for $W$.
