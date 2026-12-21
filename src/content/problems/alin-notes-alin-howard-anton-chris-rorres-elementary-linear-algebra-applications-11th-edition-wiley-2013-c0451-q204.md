---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q204.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

14. $T: P_1 \to P_1$ is defined by $T(a_0 + a_1x) = a_0 + a_1(x + 1)$, and
$B = \{p_1, p_2\}$ and $B' = \{q_1, q_2\}$, where
$$p_1 = 6 + 3x, \quad p_2 = 10 + 2x \qquad q_1 = 2, \quad q_2 = 3 + 2x.$$

## Hint

Write $T(p_1)$ and $T(p_2)$ as combinations of $p_1, p_2$ by solving two small linear systems. Do the same for $q_1, q_2$ to get $P_{B' \to B}$.

## Solution

First compute $T(p) = p + a_1$ for $p = a_0 + a_1x$: $T(p_1) = 9 + 3x$ and $T(p_2) = 12 + 2x$. Solving
$$9 + 3x = a(6 + 3x) + b(10 + 2x), \qquad 12 + 2x = a(6 + 3x) + b(10 + 2x)$$
gives $T(p_1) = \frac{2}{3}p_1 + \frac{1}{2}p_2$ and $T(p_2) = -\frac{2}{9}p_1 + \frac{4}{3}p_2$, so
$$[T]_B = \begin{bmatrix} 2/3 & -2/9 \\ 1/2 & 4/3 \end{bmatrix}.$$
Next express $B'$ in $B$: $q_1 = 2 = -\frac{2}{9}p_1 + \frac{1}{3}p_2$ and $q_2 = 3 + 2x = \frac{7}{9}p_1 - \frac{1}{6}p_2$, so
$$P = P_{B' \to B} = \begin{bmatrix} -2/9 & 7/9 \\ 1/3 & -1/6 \end{bmatrix}.$$
By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}.$$
This is easily checked directly: $T(q_1) = T(2) = 2 = q_1$ and $T(q_2) = T(3 + 2x) = 5 + 2x = q_1 + q_2$, giving columns $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
