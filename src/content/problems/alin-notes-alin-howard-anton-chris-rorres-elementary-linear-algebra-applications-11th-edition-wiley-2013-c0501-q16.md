---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 32
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","True","True","True","True","False","True","False"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(a) A matrix cannot be similar to itself.

(b) If $A$ is similar to $B$, and $B$ is similar to $C$, then $A$ is similar to $C$.

(c) If $A$ and $B$ are similar and $B$ is singular, then $A$ is singular.

(d) If $A$ and $B$ are invertible and similar, then $A^{-1}$ and $B^{-1}$ are similar.

(e) If $T_1 : R^n \to R^n$ and $T_2 : R^n \to R^n$ are linear operators, and if $[T_1]_{B',B} = [T_2]_{B',B}$ with respect to two bases $B$ and $B'$ for $R^n$, then $T_1(\mathbf{x}) = T_2(\mathbf{x})$ for every vector $\mathbf{x}$ in $R^n$.

(f) If $T_1 : R^n \to R^n$ is a linear operator, and if $[T_1]_B = [T_1]_{B'}$ with respect to two bases $B$ and $B'$ for $R^n$, then $B = B'$.

(g) If $T : R^n \to R^n$ is a linear operator, and if $[T]_B = I_n$ with respect to some basis $B$ for $R^n$, then $T$ is the identity operator on $R^n$.

(h) If $T : R^n \to R^n$ is a linear operator, and if $[T]_{B',B} = I_n$ with respect to two bases $B$ and $B'$ for $R^n$, then $T$ is the identity operator on $R^n$.

## Hint

For each false statement, try the identity operator or a simple matrix that is similar only to itself.

## Solution

(a) False. $A = I^{-1}AI$, so every matrix is similar to itself.

(b) True. If $A = P^{-1}BP$ and $B = Q^{-1}CQ$, then $A = (QP)^{-1}C(QP)$, and $QP$ is invertible.

(c) True. Similar matrices have equal determinants, and $\det(B) = 0$ forces $\det(A) = 0$.

(d) True. From $A = P^{-1}BP$ we get $A^{-1} = P^{-1}B^{-1}P$.

(e) True. The coordinate vectors of $T_1(\mathbf{x})$ and $T_2(\mathbf{x})$ in $B'$ are both $[T_1]_{B',B}[\mathbf{x}]_B$, so the vectors are equal.

(f) False. Let $T_1 = I$ on $R^2$, $B = \{\mathbf{e}_1, \mathbf{e}_2\}$ and $B' = \{\mathbf{e}_2, \mathbf{e}_1\}$. Then $[T_1]_B = [T_1]_{B'} = I_2$ but $B \neq B'$.

(g) True. $[T]_B = I_n$ means $T(\mathbf{v}_i) = \mathbf{v}_i$ for every basis vector, so $T$ fixes a basis and is the identity.

(h) False. $[T]_{B',B} = I_n$ means $T(\mathbf{v}_i) = \mathbf{w}_i$, where $\mathbf{w}_i$ is the $i$-th vector of $B'$. For $B' \neq B$ this is not the identity. For example, on $R^2$ with $B = \{\mathbf{e}_1, \mathbf{e}_2\}$ and $B' = \{\mathbf{e}_2, \mathbf{e}_1\}$, $[T]_{B',B} = I_2$ for the coordinate-swap operator $T(x_1, x_2) = (x_2, x_1)$, which is not the identity.
