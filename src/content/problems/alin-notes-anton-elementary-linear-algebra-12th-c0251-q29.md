---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 29
question_label: "4.4 True-False Exercises (TF)"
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
  - "false"
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(h) determine whether the statement is true or false, and justify your answer.

a. A set containing a single vector is linearly independent.

b. No linearly independent set contains the zero vector.

c. Every linearly dependent set contains the zero vector.

d. If the set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent, then $\{k\mathbf{v}_1, k\mathbf{v}_2, k\mathbf{v}_3\}$ is also linearly independent for every nonzero scalar $k$.

e. If $\mathbf{v}_1, \ldots, \mathbf{v}_n$ are linearly dependent nonzero vectors, then at least one vector $\mathbf{v}_k$ is a unique linear combination of $\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}$.

f. The set of $2 \times 2$ matrices that contain exactly two 1's and two 0's is a linearly independent set in $M_{22}$.

g. The three polynomials $(x - 1)(x + 2)$, $x(x + 2)$, and $x(x - 1)$ are linearly independent.

h. The functions $f_1$ and $f_2$ are linearly dependent if there is a real number $x$ such that $k_1f_1(x) + k_2f_2(x) = 0$ for some scalars $k_1$ and $k_2$.

## Hint

For each false statement, produce a counterexample. For each true statement, use the definitions of linear independence and dependence.

## Solution

**a. False.** A one-vector set $\{\mathbf{v}\}$ is linearly independent only when $\mathbf{v} \neq \mathbf{0}$, because $1\cdot\mathbf{0} = \mathbf{0}$ is a nontrivial dependence.

**b. True.** If the zero vector is in $S$, then $1\cdot\mathbf{0} = \mathbf{0}$ is a nontrivial combination equal to zero, so $S$ is dependent.

**c. False.** In $\mathbb{R}^2$ the set $\{(1, 0), (2, 0)\}$ is linearly dependent, since $2(1, 0) - 1(2, 0) = \mathbf{0}$, yet it contains no zero vector.

**d. True.** If $c_1(k\mathbf{v}_1) + c_2(k\mathbf{v}_2) + c_3(k\mathbf{v}_3) = \mathbf{0}$, then $k(c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3) = \mathbf{0}$. Since $k \neq 0$, the independence of the $\mathbf{v}_i$ gives $c_1 = c_2 = c_3 = 0$.

**e. True.** Since the set is dependent, there is a nontrivial combination $\sum c_i\mathbf{v}_i = \mathbf{0}$. Let $k$ be the largest index with $c_k \neq 0$. Then $\mathbf{v}_k = -\frac{1}{c_k}\sum_{i<k} c_i\mathbf{v}_i$ is a combination of its predecessors. The representation is unique because $\{\mathbf{v}_1, \ldots, \mathbf{v}_{k-1}\}$ is linearly independent by the choice of $k$ (a dependence there would give a nontrivial combination with a largest index smaller than $k$).

**f. False.** There are $\binom{4}{2} = 6$ such matrices, but $\dim(M_{22}) = 4$, so six vectors cannot be independent. For instance
$$\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} + \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix} + \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}.$$

**g. True.** Suppose $c_1(x - 1)(x + 2) + c_2x(x + 2) + c_3x(x - 1) = 0$. Substituting $x = 0$ gives $-2c_1 = 0$, $x = 1$ gives $3c_2 = 0$, and $x = -2$ gives $6c_3 = 0$. Hence $c_1 = c_2 = c_3 = 0$.

**h. False.** Dependence requires the same scalars, not all zero, to make the combination vanish for every $x$. For $f_1(x) = x$ and $f_2(x) = 1$ the equation $1\cdot f_1(0) + 0\cdot f_2(0) = 0$ holds at $x = 0$, yet the two functions are linearly independent.
