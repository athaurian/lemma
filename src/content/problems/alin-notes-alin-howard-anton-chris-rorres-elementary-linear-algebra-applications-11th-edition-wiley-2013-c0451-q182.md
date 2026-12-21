---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q182.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

16. Let $T : M_{22} \to \mathbb{R}^2$ be the linear transformation given by
$$T\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} a + b + c \\ d \end{pmatrix}$$
and let $B$ be the standard basis for $M_{22}$, $B'$ the standard basis for $\mathbb{R}^2$, and
$$B'' = \left\{ \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \begin{pmatrix} -1 \\ 0 \end{pmatrix} \right\}.$$

(a) Find $[T]_{B',B}$ and $[T]_{B'',B}$.

(b) Compute $T\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ using the three-step procedure that was illustrated in Example 2 for both matrices found in part (a).

(c) Check the results obtained in part (b) by computing $T\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ directly.

## Hint

Evaluate $T$ on the four standard basis matrices of $M_{22}$. For $B''$ coordinates of $(y_1, y_2)$, solve $a(1,1) + b(-1,0) = (y_1, y_2)$.

## Solution

(a) $T(E_{11}) = (1, 0)$, $T(E_{12}) = (1, 0)$, $T(E_{21}) = (1, 0)$, $T(E_{22}) = (0, 1)$, hence
$$[T]_{B',B} = \begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
Since $(1, 0) = 0\begin{pmatrix} 1 \\ 1 \end{pmatrix} - 1\begin{pmatrix} -1 \\ 0 \end{pmatrix}$ and $(0, 1) = 1\begin{pmatrix} 1 \\ 1 \end{pmatrix} + 1\begin{pmatrix} -1 \\ 0 \end{pmatrix}$,
$$[T]_{B'',B} = \begin{bmatrix} 0 & 0 & 0 & 1 \\ -1 & -1 & -1 & 1 \end{bmatrix}.$$

(b) The standard coordinates of $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ in $B$ are $(1, 2, 3, 4)^T$. Using $[T]_{B',B}$:
$$\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 6 \\ 4 \end{bmatrix}.$$
Using $[T]_{B'',B}$:
$$\begin{bmatrix} 0 & 0 & 0 & 1 \\ -1 & -1 & -1 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 3 \\ 4 \end{bmatrix} = \begin{bmatrix} 4 \\ -2 \end{bmatrix},$$
and converting back, $4\begin{pmatrix} 1 \\ 1 \end{pmatrix} - 2\begin{pmatrix} -1 \\ 0 \end{pmatrix} = \begin{pmatrix} 6 \\ 4 \end{pmatrix}$.

(c) Directly, $T\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} 1 + 2 + 3 \\ 4 \end{pmatrix} = \begin{pmatrix} 6 \\ 4 \end{pmatrix}$, in agreement with part (b).
