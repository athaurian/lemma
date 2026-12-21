---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 3
question_label: "5.5 Exercise 3"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q03.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 351 / book p. 337)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, use Formulas (11) and (12) to compute the state vector $x_4$ in two different ways.

$$P = \begin{bmatrix} 0.5 & 0.6 \\ 0.5 & 0.4 \end{bmatrix}, \quad x_0 = \begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix}$$

## Hint

Formula (11) is the recursion $x_{k+1} = Px_k$, applied four times. Formula (12) is the closed form $x_k = P^kx_0$.

## Solution

Way 1, iterating $x_{k+1} = Px_k$:

$$x_1 = \begin{bmatrix} 0.5 & 0.6 \\ 0.5 & 0.4 \end{bmatrix}\begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} = \begin{bmatrix} 0.55 \\ 0.45 \end{bmatrix}$$

$$x_2 = \begin{bmatrix} 0.5 & 0.6 \\ 0.5 & 0.4 \end{bmatrix}\begin{bmatrix} 0.55 \\ 0.45 \end{bmatrix} = \begin{bmatrix} 0.545 \\ 0.455 \end{bmatrix}$$

$$x_3 = \begin{bmatrix} 0.5 & 0.6 \\ 0.5 & 0.4 \end{bmatrix}\begin{bmatrix} 0.545 \\ 0.455 \end{bmatrix} = \begin{bmatrix} 0.5455 \\ 0.4545 \end{bmatrix}$$

$$x_4 = \begin{bmatrix} 0.5 & 0.6 \\ 0.5 & 0.4 \end{bmatrix}\begin{bmatrix} 0.5455 \\ 0.4545 \end{bmatrix} = \begin{bmatrix} 0.54545 \\ 0.45455 \end{bmatrix}$$

Way 2, using $x_4 = P^4x_0$:

$$P^2 = \begin{bmatrix} 0.55 & 0.54 \\ 0.45 & 0.46 \end{bmatrix}, \quad P^4 = (P^2)^2 = \begin{bmatrix} 0.5455 & 0.5454 \\ 0.4545 & 0.4546 \end{bmatrix}$$

$$x_4 = P^4x_0 = \begin{bmatrix} 0.5455 & 0.5454 \\ 0.4545 & 0.4546 \end{bmatrix}\begin{bmatrix} 0.5 \\ 0.5 \end{bmatrix} = \begin{bmatrix} 0.54545 \\ 0.45455 \end{bmatrix}$$

Exact values: $x_4 = \begin{bmatrix} 10909/20000 \\ 9091/20000 \end{bmatrix}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q03.py` checks that both methods give the same exact vector.
