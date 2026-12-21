---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 58
question_label: "4.5 Exercise 27"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q58.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 5"
    id: alin-notes-anton-elementary-linear-algebra-12th-c0251-q36
  - kind: problem
    label: "Exercise 2"
    id: alin-notes-anton-elementary-linear-algebra-12th-c0251-q33
  - kind: problem
    label: "Exercise 3"
    id: alin-notes-anton-elementary-linear-algebra-12th-c0251-q34
has_diagram: false
has_illegible: false
---

## Problem

Consider the coordinate vectors
$$[\mathbf{w}]_S = \begin{bmatrix} 6 \\ -1 \\ 4 \end{bmatrix}, \quad [\mathbf{q}]_S = \begin{bmatrix} 3 \\ 0 \\ 4 \end{bmatrix}, \quad [B]_S = \begin{bmatrix} -8 \\ 7 \\ 6 \\ 3 \end{bmatrix}$$
a. Find $\mathbf{w}$ if $S$ is the basis in Exercise 2.

b. Find $\mathbf{q}$ if $S$ is the basis in Exercise 3.

c. Find $B$ if $S$ is the basis in Exercise 5.

## Hint

The coordinate vector lists the coefficients of the basis vectors, so rebuild each object as that linear combination.

## Solution

**a.** The basis of Exercise 2 is $\{(3, 1, -4), (2, 5, 6), (1, 4, 8)\}$, so
$$\mathbf{w} = 6(3, 1, -4) - (2, 5, 6) + 4(1, 4, 8) = (20, 17, 2).$$

**b.** The basis of Exercise 3 is $\{x^2 + 1, x^2 - 1, 2x - 1\}$, so
$$\mathbf{q} = 3(x^2 + 1) + 0(x^2 - 1) + 4(2x - 1) = 3x^2 + 8x - 1.$$

**c.** The basis of Exercise 5 is
$$\begin{bmatrix} 3 & 6 \\ 3 & -6 \end{bmatrix}, \quad \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}, \quad \begin{bmatrix} 0 & -8 \\ -12 & -4 \end{bmatrix}, \quad \begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix}.$$
Thus
$$B = -8\begin{bmatrix} 3 & 6 \\ 3 & -6 \end{bmatrix} + 7\begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix} + 6\begin{bmatrix} 0 & -8 \\ -12 & -4 \end{bmatrix} + 3\begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} -21 & -103 \\ -106 & 30 \end{bmatrix}.$$
