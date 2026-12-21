---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q176"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q176.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493-494 / book p. 479-480)"
rubric_files: []
has_diagram: false
---

## Problem

10. Let $A = \begin{bmatrix} 3 & -2 & 1 & 0 \\ 1 & 6 & 2 & 1 \\ -3 & 0 & 7 & 1 \end{bmatrix}$ be the matrix for $T : \mathbb{R}^4 \to \mathbb{R}^3$ relative to the bases $B = \{v_1, v_2, v_3, v_4\}$ and $B' = \{w_1, w_2, w_3\}$, where
$$v_1 = \begin{bmatrix} 0 \\ 1 \\ 1 \\ 1 \end{bmatrix}, \quad v_2 = \begin{bmatrix} 2 \\ 1 \\ -1 \\ -1 \end{bmatrix}, \quad v_3 = \begin{bmatrix} 1 \\ 4 \\ -1 \\ 2 \end{bmatrix}, \quad v_4 = \begin{bmatrix} 6 \\ 9 \\ 4 \\ 2 \end{bmatrix}$$
$$w_1 = \begin{bmatrix} 0 \\ 8 \\ 8 \end{bmatrix}, \quad w_2 = \begin{bmatrix} -7 \\ 8 \\ 1 \end{bmatrix}, \quad w_3 = \begin{bmatrix} -6 \\ 9 \\ 1 \end{bmatrix}$$

(a) Find $[T(v_1)]_{B'}$, $[T(v_2)]_{B'}$, $[T(v_3)]_{B'}$, and $[T(v_4)]_{B'}$.

(b) Find $T(v_1)$, $T(v_2)$, $T(v_3)$, and $T(v_4)$.

(c) Find a formula for $T\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}$.

(d) Use the formula obtained in (c) to compute $T\begin{pmatrix} 2 \\ 2 \\ 0 \\ 0 \end{pmatrix}$.

## Hint

The columns of $A$ are the $B'$-coordinate vectors of $T(v_1), \dots, T(v_4)$. To get actual vectors, multiply $A$'s columns by the basis $B'$. For (c) use $[T(x)]_{B'} = A[x]_B$ with $x = P[x]_B$, where $P$ has columns $v_1, \dots, v_4$.

## Solution

(a) The columns of $A$ give
$$[T(v_1)]_{B'} = \begin{bmatrix} 3 \\ 1 \\ -3 \end{bmatrix}, \quad [T(v_2)]_{B'} = \begin{bmatrix} -2 \\ 6 \\ 0 \end{bmatrix}, \quad [T(v_3)]_{B'} = \begin{bmatrix} 1 \\ 2 \\ 7 \end{bmatrix}, \quad [T(v_4)]_{B'} = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}.$$

(b) Multiplying each coordinate vector by $B'$:
$$T(v_1) = 3w_1 + w_2 - 3w_3 = \begin{bmatrix} 11 \\ 5 \\ 22 \end{bmatrix}, \quad T(v_2) = -2w_1 + 6w_2 = \begin{bmatrix} -42 \\ 32 \\ -10 \end{bmatrix},$$
$$T(v_3) = w_1 + 2w_2 + 7w_3 = \begin{bmatrix} -56 \\ 87 \\ 17 \end{bmatrix}, \quad T(v_4) = w_2 + w_3 = \begin{bmatrix} -13 \\ 17 \\ 2 \end{bmatrix}.$$

(c) Let $P$ have columns $v_1, \dots, v_4$ and $W$ have columns $w_1, w_2, w_3$. From $[T(x)]_{B'} = A[x]_B$ and $[x]_B = P^{-1}x$, we get $T(x) = WAP^{-1}x$. Since
$$WAP^{-1} = \begin{bmatrix} -253/10 & 49/5 & 241/10 & -229/10 \\ 115/2 & -39 & -65/2 & 153/2 \\ 66 & -60 & -9 & 91 \end{bmatrix},$$
$$T\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix} = \begin{bmatrix} -\frac{253}{10}x_1 + \frac{49}{5}x_2 + \frac{241}{10}x_3 - \frac{229}{10}x_4 \\[2pt] \frac{115}{2}x_1 - 39x_2 - \frac{65}{2}x_3 + \frac{153}{2}x_4 \\[2pt] 66x_1 - 60x_2 - 9x_3 + 91x_4 \end{bmatrix}.$$

(d) $T\begin{pmatrix} 2 \\ 2 \\ 0 \\ 0 \end{pmatrix} = \begin{bmatrix} -31 \\ 37 \\ 12 \end{bmatrix}$.
