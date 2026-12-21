---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q183.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

17. (Calculus required) Let $D : P_2 \to P_2$ be the differentiation operator $D(p) = p'(x)$.

(a) Find the matrix for $D$ relative to the basis $B = \{p_1, p_2, p_3\}$ for $P_2$ in which $p_1 = 1$, $p_2 = x$, $p_3 = x^2$.

(b) Use the matrix in part (a) to compute $D(6 - 6x + 24x^2)$.

## Hint

Differentiate each basis vector and express the result in $B$. For (b) multiply the matrix by the coordinate vector $(6, -6, 24)^T$.

## Solution

(a) $D(p_1) = 0$, $D(p_2) = 1 = p_1$, $D(p_3) = 2x = 2p_2$, so
$$[D]_B = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}.$$

(b) $[6 - 6x + 24x^2]_B = (6, -6, 24)^T$ and
$$[D]_B\begin{bmatrix} 6 \\ -6 \\ 24 \end{bmatrix} = \begin{bmatrix} -6 \\ 48 \\ 0 \end{bmatrix},$$
so $D(6 - 6x + 24x^2) = -6 + 48x$. Indeed, differentiating directly gives $-6 + 48x$.
