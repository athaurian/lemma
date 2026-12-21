---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 24
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "false"
  - "false"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 495 / book p. 481)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) If the matrix of a linear transformation $T : V \to W$ relative to some bases of $V$ and $W$ is $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix}$, then there is a nonzero vector $x$ in $V$ such that $T(x) = 2x$.

(b) If the matrix of a linear transformation $T : V \to W$ relative to bases for $V$ and $W$ is $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix}$, then there is a nonzero vector $x$ in $V$ such that $T(x) = 4x$.

(c) If the matrix of a linear transformation $T : V \to W$ relative to certain bases for $V$ and $W$ is $\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$, then $T$ is one-to-one.

(d) If $S : V \to V$ and $T : V \to V$ are linear operators and $B$ is a basis for $V$, then the matrix of $S \circ T$ relative to $B$ is $[T]_B[S]_B$.

(e) If $T : V \to V$ is an invertible linear operator and $B$ is a basis for $V$, then the matrix for $T^{-1}$ relative to $B$ is $[T]_B^{-1}$.

## Hint

A matrix entry relates coordinate vectors in two possibly different bases, so an eigenvalue of the matrix does not automatically give $T(x) = \lambda x$. For (c) check invertibility of the matrix, and for (d) recall the order in which composition multiplies matrices.

## Solution

(a) False. The matrix has eigenvalue $2$, so there is a nonzero coordinate vector $c$ with $Ac = 2c$, but $[T(x)]_{B'} = 2[x]_B$ does not imply $T(x) = 2x$ when the two bases differ. Counterexample: $V = W = \mathbb{R}^2$, $B$ the standard basis, $B' = \{(0,1), (1,0)\}$, and $T(x, y) = (3y, 2x + 4y)$. Then $[T]_{B',B} = \begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix}$, but $T(x, y) = 2(x, y)$ forces $3y = 2x$ and $2x + 4y = 2y$, hence $y = 0$ and $x = 0$.

(b) False. With the same example, $T(x, y) = 4(x, y)$ forces $3y = 4x$ and $2x + 4y = 4y$, hence $x = 0$ and $y = 0$. Also $4$ is not an eigenvalue of $\begin{bmatrix} 2 & 4 \\ 0 & 3 \end{bmatrix}$.

(c) True. The matrix $\begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ has determinant $3 - 8 = -5 \ne 0$, so it is invertible, and a linear transformation whose matrix relative to bases is invertible is one-to-one.

(d) False. The correct identity is $[S \circ T]_B = [S]_B[T]_B$, since $(S \circ T)(v) = S(T(v))$ applies $T$ first. The statement reverses the order.

(e) True. The matrix of the identity is the identity, so from $T \circ T^{-1} = I$ we get $[T]_B[T^{-1}]_B = I$, hence $[T^{-1}]_B = [T]_B^{-1}$.
