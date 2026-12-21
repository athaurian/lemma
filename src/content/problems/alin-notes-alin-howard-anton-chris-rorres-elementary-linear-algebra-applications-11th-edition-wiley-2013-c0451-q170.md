---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q170"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q170.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

4. Let $T : \mathbb{R}^2 \to \mathbb{R}^2$ be the linear operator defined by
$$T\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} x_1 - x_2 \\ x_1 + x_2 \end{pmatrix}$$
and let $B = \{u_1, u_2\}$ be the basis for which
$$u_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix} \quad \text{and} \quad u_2 = \begin{pmatrix} -1 \\ 0 \end{pmatrix}.$$

(a) Find $[T]_B$.

(b) Verify that Formula (8) holds for every vector $x$ in $\mathbb{R}^2$.

## Hint

The columns of $[T]_B$ are $[T(u_1)]_B$ and $[T(u_2)]_B$, so express $T(u_1)$ and $T(u_2)$ as combinations of $u_1$ and $u_2$. Formula (8) is $[T(x)]_B = [T]_B[x]_B$.

## Solution

(a) $T(u_1) = T(1, 1) = (0, 2)$ and $T(u_2) = T(-1, 0) = (-1, -1)$. Solving
$$(0, 2) = 2u_1 + 2u_2, \qquad (-1, -1) = -u_1 + 0u_2,$$
gives $[T(u_1)]_B = \begin{bmatrix} 2 \\ 2 \end{bmatrix}$ and $[T(u_2)]_B = \begin{bmatrix} -1 \\ 0 \end{bmatrix}$, hence
$$[T]_B = \begin{bmatrix} 2 & -1 \\ 2 & 0 \end{bmatrix}.$$

(b) For $x = (x_1, x_2)$, solving $x = c_1u_1 + c_2u_2$ gives $c_1 = x_2$ and $c_2 = x_2 - x_1$, so $[x]_B = \begin{bmatrix} x_2 \\ x_2 - x_1 \end{bmatrix}$. Then
$$[T]_B[x]_B = \begin{bmatrix} 2x_2 - (x_2 - x_1) \\ 2x_2 \end{bmatrix} = \begin{bmatrix} x_1 + x_2 \\ 2x_2 \end{bmatrix}.$$
On the other hand $T(x) = (x_1 - x_2, x_1 + x_2)$, whose $B$-coordinates are $c_1 = x_1 + x_2$ and $c_2 = (x_1 + x_2) - (x_1 - x_2) = 2x_2$. The two sides agree for every $x$.
