---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 104
question_label: "8.1 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "false"
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 472 / book p. 458)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(i) determine whether the statement is true or false, and justify your answer.

a. If $T(c_1\mathbf{v}_1 + c_2\mathbf{v}_2) = c_1T(\mathbf{v}_1) + c_2T(\mathbf{v}_2)$ for all vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ in $V$ and all scalars $c_1$ and $c_2$, then $T$ is a linear transformation.

b. If $\mathbf{v}$ is a nonzero vector in $V$, then there is exactly one linear transformation $T : V \to W$ such that $T(-\mathbf{v}) = -T(\mathbf{v})$.

c. There is exactly one linear transformation $T : V \to W$ for which $T(\mathbf{u}+\mathbf{v}) = T(\mathbf{u}-\mathbf{v})$ for all vectors $\mathbf{u}$ and $\mathbf{v}$ in $V$.

d. If $\mathbf{v}_0$ is a nonzero vector in $V$, then $T(\mathbf{v}) = \mathbf{v}_0 + \mathbf{v}$ defines a linear operator on $V$.

e. The kernel of a linear transformation is a vector space.

f. The range of a linear transformation is a vector space.

g. If $T : P_6 \to M_{22}$ is a linear transformation, then the nullity of $T$ is $3$.

h. The function $T : M_{22} \to \mathbb{R}$ defined by $T(A) = \det A$ is a linear transformation.

i. The linear transformation $T : M_{22} \to M_{22}$ defined by $T(A) = \begin{bmatrix} 1 & 3 \\ 2 & 6 \end{bmatrix}A$ has rank $1$.

## Hint

For each false statement, produce a counterexample. For each true statement, use the definitions or the dimension theorem.

## Solution

**a. True.** Taking $c_1 = c_2 = 1$ gives additivity, taking $\mathbf{v}_2 = \mathbf{0}$ gives $T(c_1\mathbf{v}_1) = c_1T(\mathbf{v}_1)$ (and $c_1 = 0$ gives $T(\mathbf{0}) = \mathbf{0}$), so $T$ is linear.

**b. False.** Every linear transformation satisfies $T(-\mathbf{v}) = -T(\mathbf{v})$, so there are many such transformations (for example $T = 0$ and $T = I$ when $V = W$).

**c. True.** The condition $T(\mathbf{u}+\mathbf{v}) = T(\mathbf{u}-\mathbf{v})$ for all $\mathbf{u}, \mathbf{v}$ says $T(\mathbf{w}) = T(\mathbf{z})$ for all $\mathbf{w}, \mathbf{z}$ (write $\mathbf{w} = \mathbf{u}+\mathbf{v}$, $\mathbf{z} = \mathbf{u}-\mathbf{v}$). Hence $T$ is constant, and since $T(\mathbf{0}) = \mathbf{0}$ the only possibility is the zero transformation.

**d. False.** $T(\mathbf{0}) = \mathbf{v}_0 \neq \mathbf{0}$.

**e. True.** This is Theorem 8.1.3(a).

**f. True.** This is Theorem 8.1.3(b).

**g. False.** By the dimension theorem, nullity $= 7 - \operatorname{rank}(T)$, and since $\operatorname{rank}(T) \le \dim(M_{22}) = 4$ we get nullity $\ge 3$, but it need not equal $3$ (for example the zero transformation has nullity $7$).

**h. False.** For $A = 2I$, $T(2I) = 4$ while $2T(I) = 2$.

**i. True.** The rank of $T$ equals the rank of $\begin{bmatrix} 1 & 3 \\ 2 & 6 \end{bmatrix}$, which is $1$ because its second row is twice the first.
