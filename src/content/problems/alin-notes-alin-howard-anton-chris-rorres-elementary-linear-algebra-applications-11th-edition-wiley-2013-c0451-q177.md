---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q177.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

11. Let $A = \begin{bmatrix} 1 & 3 & -1 \\ 2 & 0 & 5 \\ 6 & -2 & 4 \end{bmatrix}$ be the matrix for $T : P_2 \to P_2$ with respect to the basis $B = \{v_1, v_2, v_3\}$, where $v_1 = 3x + 3x^2$, $v_2 = -1 + 3x + 2x^2$, $v_3 = 3 + 7x + 2x^2$.

(a) Find $[T(v_1)]_B$, $[T(v_2)]_B$, and $[T(v_3)]_B$.

(b) Find $T(v_1)$, $T(v_2)$, and $T(v_3)$.

(c) Find a formula for $T(a_0 + a_1x + a_2x^2)$.

(d) Use the formula obtained in (c) to compute $T(1 + x^2)$.

## Hint

The columns of $A$ are the $B$-coordinate vectors of $T(v_1), T(v_2), T(v_3)$. For (c) write $[T(p)]_B = A[p]_B$ and $[p]_B = P^{-1}(a_0, a_1, a_2)^T$, where $P$ has columns $v_1, v_2, v_3$ expressed in the standard basis.

## Solution

(a) The columns of $A$ give
$$[T(v_1)]_B = \begin{bmatrix} 1 \\ 2 \\ 6 \end{bmatrix}, \quad [T(v_2)]_B = \begin{bmatrix} 3 \\ 0 \\ -2 \end{bmatrix}, \quad [T(v_3)]_B = \begin{bmatrix} -1 \\ 5 \\ 4 \end{bmatrix}.$$

(b) Expanding in the basis $B$:
$$T(v_1) = v_1 + 2v_2 + 6v_3 = 16 + 51x + 19x^2,$$
$$T(v_2) = 3v_1 - 2v_3 = -6 - 5x + 5x^2,$$
$$T(v_3) = -v_1 + 5v_2 + 4v_3 = 7 + 40x + 15x^2.$$

(c) With $P = \begin{bmatrix} 0 & -1 & 3 \\ 3 & 3 & 7 \\ 3 & 2 & 2 \end{bmatrix}$ (columns are $v_j$ in the standard basis), $[p]_B = P^{-1}(a_0, a_1, a_2)^T$ and the coefficient vector of $T(p)$ is $PAP^{-1}(a_0, a_1, a_2)^T$. Since
$$PAP^{-1} = \begin{bmatrix} 239/24 & -161/24 & 289/24 \\ 201/8 & -111/8 & 247/8 \\ 61/12 & -31/12 & 107/12 \end{bmatrix},$$
$$T(a_0 + a_1x + a_2x^2) = \frac{239a_0 - 161a_1 + 289a_2}{24} + \frac{201a_0 - 111a_1 + 247a_2}{8}x + \frac{61a_0 - 31a_1 + 107a_2}{12}x^2.$$

(d) $T(1 + x^2) = 22 + 56x + 14x^2$.
