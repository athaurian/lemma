---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 4
question_label: "5.5 Exercise 4"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q04.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, use Formulas (11) and (12) to compute the state vector $x_4$ in two different ways.

$$P = \begin{bmatrix} 0.8 & 0.5 \\ 0.2 & 0.5 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

## Hint

Apply the recursion $x_{k+1} = Px_k$ four times, then repeat with the closed form $x_k = P^kx_0$, and compare the two results.

## Solution

Way 1, iterating $x_{k+1} = Px_k$:

$$x_1 = \begin{bmatrix} 0.8 \\ 0.2 \end{bmatrix}, \quad x_2 = \begin{bmatrix} 0.74 \\ 0.26 \end{bmatrix}, \quad x_3 = \begin{bmatrix} 0.722 \\ 0.278 \end{bmatrix}, \quad x_4 = \begin{bmatrix} 0.7166 \\ 0.2834 \end{bmatrix}$$

Way 2, using $x_4 = P^4x_0$:

$$P^2 = \begin{bmatrix} 0.74 & 0.65 \\ 0.26 & 0.35 \end{bmatrix}, \quad P^4 = \begin{bmatrix} 0.7166 & 0.6465 \\ 0.2834 & 0.3535 \end{bmatrix}$$

$$x_4 = P^4x_0 = \begin{bmatrix} 0.7166 \\ 0.2834 \end{bmatrix}$$

Exact values: $x_4 = \begin{bmatrix} 3583/5000 \\ 1417/5000 \end{bmatrix}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q04.py` checks that both methods give the same exact vector.
