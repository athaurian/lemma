---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q32"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 32
question_label: "TF"
language: "en"
topics:
  - "linear-transformations"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 507)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(a) A matrix cannot be similar to itself.

(b) If $A$ is similar to $B$, and $B$ is similar to $C$, then $A$ is similar to $C$.

(c) If $A$ and $B$ are similar and $B$ is singular, then $A$ is singular.

(d) If $A$ and $B$ are invertible and similar, then $A^{-1}$ and $B^{-1}$ are similar.

(e) If $T_1 : R^n \to R^n$ and $T_2 : R^n \to R^n$ are linear operators, and if $[T_1]_{B',B} = [T_2]_{B',B}$ with respect to two bases $B$ and $B'$ for $R^n$, then $T_1(x) = T_2(x)$ for every vector $x$ in $R^n$.

(f) If $T_1 : R^n \to R^n$ is a linear operator, and if $[T_1]_B = [T_1]_{B'}$ with respect to two bases $B$ and $B'$ for $R^n$, then $B = B'$.

(g) If $T : R^n \to R^n$ is a linear operator, and if $[T]_B = I_n$ with respect to some basis $B$ for $R^n$, then $T$ is the identity operator on $R^n$.

(h) If $T : R^n \to R^n$ is a linear operator, and if $[T]_{B',B} = I_n$ with respect to two bases $B$ and $B'$ for $R^n$, then $T$ is the identity operator on $R^n$.

## Hint

For a false statement a single counterexample suffices. For a true statement, justify it from the definitions.

## Solution

(a) False. Every matrix is similar to itself: $A = I^{-1}AI$.

(b) True. If $B = P^{-1}AP$ and $C = Q^{-1}BQ$, then $C = Q^{-1}P^{-1}APQ = (PQ)^{-1}A(PQ)$, and $PQ$ is invertible.

(c) True. Similar matrices have equal determinants, and a singular matrix has determinant zero, so $\det(A) = \det(B) = 0$ and $A$ is singular.

(d) True. From $B = P^{-1}AP$ we get $B^{-1} = P^{-1}A^{-1}P$.

(e) True. A linear operator on $R^n$ is determined by its matrix relative to any pair of bases, so equal matrices give equal operators.

(f) False. Let $T_1$ be the identity operator on $R^2$. Then $[T_1]_B = I_2 = [T_1]_{B'}$ for any two bases, for example $B = \{e_1, e_2\}$ and $B' = \{(1,1), (1,0)\}$, yet $B \neq B'$.

(g) True. $[T]_B = I_n$ means $[T(v_j)]_B = e_j$ for each basis vector $v_j$, so $T(v_j) = v_j$ for all $j$ and $T$ fixes every vector.

(h) False. The matrix $[T]_{B',B} = I_n$ only says $T$ maps the $j$-th vector of $B$ to the $j$-th vector of $B'$. For example, let $T(x) = 2x$ on $R^2$, $B = \{e_1, e_2\}$, and $B' = \{2e_1, 2e_2\}$. Then $[T]_{B',B} = I_2$, but $T$ is not the identity.
