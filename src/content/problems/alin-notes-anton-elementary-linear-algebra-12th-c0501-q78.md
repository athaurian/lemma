---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q78.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $B = \{v_1, v_2, v_3, v_4\}$ be a basis for a vector space $V$, and let $T : V \to V$ be the linear operator for which

$$T(v_1) = v_1 + v_2 + v_3 + 3v_4$$
$$T(v_2) = v_1 - v_2 + 2v_3 + 2v_4$$
$$T(v_3) = 2v_1 - 4v_2 + 5v_3 + 3v_4$$
$$T(v_4) = -2v_1 + 6v_2 - 6v_3 - 2v_4$$

(a) Find the rank and nullity of $T$.

(b) Determine whether $T$ is one-to-one.

## Hint

Write $[T]_B$ using the coordinate vectors of $T(v_1), \ldots, T(v_4)$, then compute its rank.

## Solution

The coordinate vectors relative to $B$ are the columns of

$$[T]_B = \begin{bmatrix} 1 & 1 & 2 & -2 \\ 1 & -1 & -4 & 6 \\ 1 & 2 & 5 & -6 \\ 3 & 2 & 3 & -2 \end{bmatrix}.$$

(a) Row reduction gives $\operatorname{rank}([T]_B) = 2$, hence $\operatorname{rank}(T) = 2$ and, by the dimension theorem on the four-dimensional $V$, $\operatorname{nullity}(T) = 4 - 2 = 2$. A basis for the kernel is $\{(1, -3, 1, 0), (-2, 4, 0, 1)\}$ in $B$-coordinates.

(b) $T$ is not one-to-one because $\operatorname{nullity}(T) = 2 > 0$. Equivalently, $T$ is not onto either, since $\operatorname{rank}(T) = 2 < 4$.
