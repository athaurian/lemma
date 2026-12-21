---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q197.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

7. $T: R^2 \to R^2$ is defined by
$$T\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} x_1 - 2x_2 \\ -x_2 \end{bmatrix}$$
and $B = \{u_1, u_2\}$ and $B' = \{v_1, v_2\}$, where
$$u_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}, u_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix} \qquad v_1 = \begin{bmatrix} 4 \\ 1 \end{bmatrix}, v_2 = \begin{bmatrix} 7 \\ 2 \end{bmatrix}.$$

## Hint

$B$ is the standard basis, so $[T]_B$ is the standard matrix of $T$. Then $[T]_{B'} = P^{-1}[T]_B P$ with $P = P_{B' \to B}$ whose columns are the vectors of $B'$.

## Solution

Since $B$ is the standard basis,
$$[T]_B = \begin{bmatrix} 1 & -2 \\ 0 & -1 \end{bmatrix}.$$
The transition matrix from $B'$ to $B$ has the $B'$ vectors as columns:
$$P = P_{B' \to B} = \begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix}.$$
By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix}.$$
Now $\begin{bmatrix} 1 & -2 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 4 & 7 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 2 & 3 \\ -1 & -2 \end{bmatrix}$, so
$$[T]_{B'} = \begin{bmatrix} 2 & -7 \\ -1 & 4 \end{bmatrix}\begin{bmatrix} 2 & 3 \\ -1 & -2 \end{bmatrix} = \begin{bmatrix} 11 & 20 \\ -6 & -11 \end{bmatrix}.$$
As a check, both matrices have trace $-1$ and determinant $-1$.
