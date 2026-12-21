---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 117
question_label: "4.7 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "true"
  - "true"
  - "true"
  - "false"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

a. If $B_1$ and $B_2$ are bases for a vector space $V$, then there exists a transition matrix from $B_1$ to $B_2$.

b. Transition matrices are invertible.

c. If $B$ is a basis for a vector space $\mathbb{R}^n$, then $P_{B \to B}$ is the identity matrix.

d. If $P_{B_1 \to B_2}$ is a diagonal matrix, then each vector in $B_2$ is a scalar multiple of some vector in $B_1$.

e. If each vector in $B_2$ is a scalar multiple of some vector in $B_1$, then $P_{B_1 \to B_2}$ is a diagonal matrix.

f. If $A$ is a square matrix, then $A = P_{B_1 \to B_2}$ for some bases $B_1$ and $B_2$ for $\mathbb{R}^n$.

## Hint

Remember that $P_{B_1 \to B_2}$ has the coordinate vectors of the $B_1$ vectors relative to $B_2$ as columns, and that it is always invertible.

## Solution

**a. True.** Both bases have $n$ vectors and one can form the coordinate vectors of $B_1$ relative to $B_2$.

**b. True.** $P_{B_1 \to B_2}^{-1} = P_{B_2 \to B_1}$ (Theorem 4.7.1).

**c. True.** The coordinate vector of any vector relative to $B$ is unchanged, so the transition matrix is the identity.

**d. True.** If $P_{B_1 \to B_2}$ is diagonal, its $i$-th column is $p_{ii}\mathbf{e}_i$ (a diagonal matrix is invertible, so $p_{ii} \neq 0$), meaning $\mathbf{u}_i = p_{ii}\mathbf{u}'_i$ where $\mathbf{u}_i \in B_1$ and $\mathbf{u}'_i \in B_2$. Hence each vector of $B_2$ is a scalar multiple of the corresponding vector of $B_1$.

**e. False.** Take $B_1 = \{\mathbf{e}_1, \mathbf{e}_2\}$ and $B_2 = \{\mathbf{e}_2, \mathbf{e}_1\}$. Each vector of $B_2$ is a multiple of a vector of $B_1$, but $P_{B_1 \to B_2} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ is not diagonal.

**f. False.** Transition matrices are invertible, so a singular square matrix $A$ cannot be one. For example $A = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ is not a transition matrix.
