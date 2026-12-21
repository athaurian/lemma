---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 5 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 32
question_label: "Chapter 5 Supplementary Exercise 9"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q32.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 354 / book p. 340)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 7"
    id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q30"
    excerpt: "Cayley–Hamilton Theorem: a square matrix satisfies its characteristic equation."
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 8–10, use the Cayley–Hamilton Theorem, stated in Exercise 7.

The Cayley–Hamilton Theorem provides a method for calculating powers of a matrix. For example, if $A$ is a $2 \times 2$ matrix with characteristic equation

$$c_0 + c_1\lambda + \lambda^2 = 0$$

then $c_0I + c_1A + A^2 = 0$, so

$$A^2 = -c_1A - c_0I.$$

Multiplying through by $A$ yields $A^3 = -c_1A^2 - c_0A$, which expresses $A^3$ in terms of $A^2$ and $A$, and multiplying through by $A^2$ yields $A^4 = -c_1A^3 - c_0A^2$, which expresses $A^4$ in terms of $A^3$ and $A^2$. Continuing in this way, we can calculate successive powers of $A$ by expressing them in terms of lower powers. Use this procedure to calculate $A^2$, $A^3$, $A^4$, and $A^5$ for

$$A = \begin{bmatrix} 3 & 6 \\ 1 & 2 \end{bmatrix}$$

## Hint

Here the characteristic equation is $\lambda^2 - 5\lambda = 0$, so every higher power reduces back to a multiple of $A$.

## Solution

The characteristic equation is $\lambda^2 - 5\lambda = 0$, so by Cayley–Hamilton $A^2 = 5A$. Multiplying by $A$ repeatedly:

$$A^2 = 5A = \begin{bmatrix} 15 & 30 \\ 5 & 10 \end{bmatrix}, \quad A^3 = 5A^2 = 25A = \begin{bmatrix} 75 & 150 \\ 25 & 50 \end{bmatrix}$$

$$A^4 = 25A^2 = 125A = \begin{bmatrix} 375 & 750 \\ 125 & 250 \end{bmatrix}, \quad A^5 = 125A^2 = 625A = \begin{bmatrix} 1875 & 3750 \\ 625 & 1250 \end{bmatrix}$$

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q32.py` compares each result with the direct matrix power.
