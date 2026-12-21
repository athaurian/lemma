---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q175.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

9. Let $v_1 = \begin{bmatrix} 1 \\ 3 \end{bmatrix}$ and $v_2 = \begin{bmatrix} -1 \\ 4 \end{bmatrix}$, and let $A = \begin{bmatrix} 1 & 3 \\ -2 & 5 \end{bmatrix}$ be the matrix for $T : \mathbb{R}^2 \to \mathbb{R}^2$ relative to the basis $B = \{v_1, v_2\}$.

(a) Find $[T(v_1)]_B$ and $[T(v_2)]_B$.

(b) Find $T(v_1)$ and $T(v_2)$.

(c) Find a formula for $T\begin{pmatrix} x_1 \\ x_2 \end{pmatrix}$.

(d) Use the formula obtained in (c) to compute $T\begin{pmatrix} 1 \\ 1 \end{pmatrix}$.

## Hint

The columns of $A = [T]_B$ are the coordinate vectors of $T(v_1)$ and $T(v_2)$. To convert coordinates to vectors, use $c_1v_1 + c_2v_2$.

## Solution

(a) Reading the columns of $A$: $[T(v_1)]_B = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$ and $[T(v_2)]_B = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$.

(b) $T(v_1) = 1v_1 - 2v_2 = \begin{bmatrix} 1 \\ 3 \end{bmatrix} - \begin{bmatrix} -2 \\ 8 \end{bmatrix} = \begin{bmatrix} 3 \\ -5 \end{bmatrix}$, and $T(v_2) = 3v_1 + 5v_2 = \begin{bmatrix} 3 \\ 9 \end{bmatrix} + \begin{bmatrix} -5 \\ 20 \end{bmatrix} = \begin{bmatrix} -2 \\ 29 \end{bmatrix}$.

(c) With $P = \begin{bmatrix} 1 & -1 \\ 3 & 4 \end{bmatrix}$ (columns $v_1, v_2$), we have $[x]_B = P^{-1}x$ and $[T(x)]_B = A[x]_B$, so $T(x) = P A P^{-1}x$. Since $P^{-1} = \frac{1}{7}\begin{bmatrix} 4 & 1 \\ -3 & 1 \end{bmatrix}$ and $PAP^{-1} = \frac{1}{7}\begin{bmatrix} 18 & 1 \\ -107 & 24 \end{bmatrix}$,
$$T\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{bmatrix} \frac{18}{7}x_1 + \frac{1}{7}x_2 \\[2pt] -\frac{107}{7}x_1 + \frac{24}{7}x_2 \end{bmatrix}.$$

(d) $T\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{bmatrix} 19/7 \\ -83/7 \end{bmatrix}$.
