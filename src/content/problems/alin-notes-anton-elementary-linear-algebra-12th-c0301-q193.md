---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.4 (Differential Equations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 193
question_label: "5.4 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 342 / book p. 328)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Show that every solution of $y' = ay$ has the form $y = ce^{ax}$.

[Hint: Let $y = f(x)$ be a solution of the equation, and show that $f(x)e^{-ax}$ is constant.]

## Hint

Multiply the solution by the integrating factor $e^{-ax}$ and differentiate the product.

## Solution

Let $y = f(x)$ be a solution of $y' = ay$, so $f'(x) = af(x)$. Consider the product
$$g(x) = f(x)e^{-ax}.$$
By the product rule,
$$g'(x) = f'(x)e^{-ax} - af(x)e^{-ax} = \bigl(f'(x) - af(x)\bigr)e^{-ax} = 0.$$
Since a function with zero derivative is constant, $g(x) = c$ for a constant $c$, which means
$$f(x) = ce^{ax}.$$
For any constant $c$ the function $y = ce^{ax}$ satisfies $y' = ace^{ax} = ay$. Hence the general solution of $y' = ay$ is exactly $y = ce^{ax}$.
