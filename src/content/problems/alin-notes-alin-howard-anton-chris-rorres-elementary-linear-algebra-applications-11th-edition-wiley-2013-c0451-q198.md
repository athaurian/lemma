---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q198.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

8. $T: R^2 \to R^2$ is defined by
$$T\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} x_1 + 7x_2 \\ 3x_1 - 4x_2 \end{bmatrix}$$
and $B = \{u_1, u_2\}$ and $B' = \{v_1, v_2\}$, where
$$u_1 = \begin{bmatrix} 2 \\ 2 \end{bmatrix}, u_2 = \begin{bmatrix} 4 \\ -1 \end{bmatrix} \qquad v_1 = \begin{bmatrix} 18 \\ 8 \end{bmatrix}, v_2 = \begin{bmatrix} 10 \\ 5 \end{bmatrix}.$$

## Hint

Let $Q$ be the matrix whose columns are the vectors of $B$ and $M$ the standard matrix of $T$. Then $[T]_B = Q^{-1}MQ$ and $[T]_{B'} = P^{-1}[T]_B P$ with $P = P_{B' \to B} = Q^{-1}\begin{bmatrix} v_1 & v_2 \end{bmatrix}$.

## Solution

The standard matrix of $T$ is $M = \begin{bmatrix} 1 & 7 \\ 3 & -4 \end{bmatrix}$, and $Q = \begin{bmatrix} 2 & 4 \\ 2 & -1 \end{bmatrix}$ has $\det(Q) = -10$ and $Q^{-1} = \begin{bmatrix} 1/10 & 2/5 \\ 1/5 & -1/5 \end{bmatrix}$. Thus
$$[T]_B = Q^{-1} M Q = \begin{bmatrix} 1/10 & 2/5 \\ 1/5 & -1/5 \end{bmatrix}\begin{bmatrix} 16 & -3 \\ -2 & 16 \end{bmatrix} = \begin{bmatrix} 4/5 & 61/10 \\ 18/5 & -19/5 \end{bmatrix},$$
where $MQ = \begin{bmatrix} 16 & -3 \\ -2 & 16 \end{bmatrix}$.

Next,
$$P = P_{B' \to B} = Q^{-1}\begin{bmatrix} 18 & 10 \\ 8 & 5 \end{bmatrix} = \begin{bmatrix} 5 & 3 \\ 2 & 1 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} -1 & 3 \\ 2 & -5 \end{bmatrix}.$$
By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} -1 & 3 \\ 2 & -5 \end{bmatrix}\begin{bmatrix} 81/5 & 17/2 \\ 52/5 & 7 \end{bmatrix} = \begin{bmatrix} 15 & 25/2 \\ -98/5 & -18 \end{bmatrix},$$
where $[T]_B P = \begin{bmatrix} 81/5 & 17/2 \\ 52/5 & 7 \end{bmatrix}$. As a check, both $[T]_B$ and $[T]_{B'}$ have trace $-3$ and determinant $-25$.

(Equivalently, since $B'$ vectors are given in standard coordinates, $[T]_{B'} = R^{-1}MR$ with $R = \begin{bmatrix} 18 & 10 \\ 8 & 5 \end{bmatrix}$, which gives the same result.)
