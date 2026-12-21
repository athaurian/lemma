---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q185.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494-495 / book p. 480-481)"
rubric_files: []
has_diagram: false
---

## Problem

19. (Calculus required) Let $V$ be the vector space of real-valued functions defined on the interval $(-\infty, \infty)$, and let $D : V \to V$ be the differentiation operator.

(a) Find the matrix for $D$ relative to the basis $B = \{f_1, f_2, f_3\}$ for $V$ in which $f_1 = 1$, $f_2 = \sin x$, $f_3 = \cos x$.

(b) Use the matrix in part (a) to compute $D(2 + 3\sin x - 4\cos x)$.

## Hint

Differentiate each basis function and write the result as a combination of $f_1, f_2, f_3$. For (b) multiply the matrix by the coordinate vector $(2, 3, -4)^T$.

## Solution

(a) $D(f_1) = 0$, $D(f_2) = \cos x = f_3$, $D(f_3) = -\sin x = -f_2$, so
$$[D]_B = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}.$$

(b) $[2 + 3\sin x - 4\cos x]_B = (2, 3, -4)^T$ and
$$[D]_B\begin{bmatrix} 2 \\ 3 \\ -4 \end{bmatrix} = \begin{bmatrix} 0 \\ 4 \\ 3 \end{bmatrix},$$
so $D(2 + 3\sin x - 4\cos x) = 4\sin x + 3\cos x$. Indeed, differentiating directly gives $3\cos x + 4\sin x$.
