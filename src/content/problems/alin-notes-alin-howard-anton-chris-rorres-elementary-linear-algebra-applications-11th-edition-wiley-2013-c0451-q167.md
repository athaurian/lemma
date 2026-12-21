---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q167"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q167.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

1. Let $T : P_2 \to P_3$ be the linear transformation defined by $T(p(x)) = xp(x)$.

(a) Find the matrix for $T$ relative to the standard bases $B = \{u_1, u_2, u_3\}$ and $B' = \{v_1, v_2, v_3, v_4\}$, where
$$u_1 = 1,\ u_2 = x,\ u_3 = x^2$$
$$v_1 = 1,\ v_2 = x,\ v_3 = x^2,\ v_4 = x^3$$

(b) Verify that the matrix $[T]_{B',B}$ obtained in part (a) satisfies Formula (5) for every vector $x = c_0 + c_1x + c_2x^2$ in $P_2$.

## Hint

The columns of $[T]_{B',B}$ are the coordinate vectors $[T(u_j)]_{B'}$. Formula (5) reads $[T(x)]_{B'} = [T]_{B',B}[x]_B$.

## Solution

(a) $T(u_1) = x = v_2$, $T(u_2) = x^2 = v_3$, and $T(u_3) = x^3 = v_4$. Hence
$$[T]_{B',B} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) For $x = c_0 + c_1x + c_2x^2$ we have $[x]_B = \begin{bmatrix} c_0 \\ c_1 \\ c_2 \end{bmatrix}$, so
$$[T]_{B',B}[x]_B = \begin{bmatrix} 0 \\ c_0 \\ c_1 \\ c_2 \end{bmatrix}.$$
On the other hand $T(x) = c_0x + c_1x^2 + c_2x^3$, whose coordinate vector in $B'$ is $\begin{bmatrix} 0 \\ c_0 \\ c_1 \\ c_2 \end{bmatrix}$. The two sides agree for all $c_0, c_1, c_2$.
