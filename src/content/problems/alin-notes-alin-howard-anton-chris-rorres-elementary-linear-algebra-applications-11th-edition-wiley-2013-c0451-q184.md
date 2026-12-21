---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q184.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

18. (Calculus required) Let $D : P_2 \to P_2$ be the differentiation operator $D(p) = p'(x)$.

(a) Find the matrix for $D$ relative to the basis $B = \{p_1, p_2, p_3\}$ for $P_2$ in which $p_1 = 2$, $p_2 = 2 - 3x$, $p_3 = 2 - 3x + 8x^2$.

(b) Use the matrix in part (a) to compute $D(6 - 6x + 24x^2)$.

## Hint

Differentiate each $p_j$ and express the result as a combination of $p_1, p_2, p_3$. For (b) first find the $B$-coordinates of $6 - 6x + 24x^2$.

## Solution

(a) $D(p_1) = 0$, $D(p_2) = -3$, $D(p_3) = -3 + 16x$. Expressing in $B$: $-3 = -\frac{3}{2}p_1$, and $-3 + 16x = \frac{23}{6}p_1 - \frac{16}{3}p_2$ (since $-\frac{16}{3}(2 - 3x) = -\frac{32}{3} + 16x$ and $\frac{23}{6} \cdot 2 - \frac{32}{3} = -3$). Hence
$$[D]_B = \begin{bmatrix} 0 & -3/2 & 23/6 \\ 0 & 0 & -16/3 \\ 0 & 0 & 0 \end{bmatrix}.$$

(b) Writing $6 - 6x + 24x^2 = c_1p_1 + c_2p_2 + c_3p_3$ gives $8c_3 = 24$, so $c_3 = 3$, then $-3c_2 - 3c_3 = -6$, so $c_2 = -1$, and $2c_1 + 2c_2 + 2c_3 = 6$, so $c_1 = 1$. Thus the coordinate vector is $(1, -1, 3)^T$ and
$$[D]_B\begin{bmatrix} 1 \\ -1 \\ 3 \end{bmatrix} = \begin{bmatrix} 3/2 + 23/2 \\ -16 \\ 0 \end{bmatrix} = \begin{bmatrix} 13 \\ -16 \\ 0 \end{bmatrix}.$$
So $D(6 - 6x + 24x^2) = 13p_1 - 16p_2 = 26 - 32 + 48x = -6 + 48x$, matching direct differentiation.
