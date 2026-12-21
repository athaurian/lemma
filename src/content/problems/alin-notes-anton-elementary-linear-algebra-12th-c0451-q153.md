---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 153
question_label: "8.2 True-False Exercises (TF)"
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
  - "true"
  - "true"
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(j) determine whether the statement is true or false, and justify your answer.

a. $T : V \to W$ is one-to-one if and only if $T(\mathbf{u}) \neq T(\mathbf{v})$ whenever $\mathbf{u} \neq \mathbf{v}$.

b. $T : V \to W$ is one-to-one if and only if for each vector $\mathbf{w}$ in the range of $T$ there is exactly one vector $\mathbf{v}$ in $V$ such that $T(\mathbf{v}) = \mathbf{w}$.

c. The inverse of a one-to-one linear transformation is a linear transformation.

d. If a linear transformation $T$ has an inverse, then the kernel of $T$ is the zero subspace.

e. If $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$ is the orthogonal projection onto the $x$-axis, then $T^{-1} : \mathbb{R}^{2} \to \mathbb{R}^{2}$ maps each point on the $x$-axis onto a line that is perpendicular to the $x$-axis.

f. If $T_1 : U \to V$ and $T_2 : V \to W$ are linear transformations, and if $T_1$ is not one-to-one, then neither is $T_2 \circ T_1$.

g. If $A$ is an $n \times n$ matrix and if the linear system $A\mathbf{x} = \mathbf{0}$ has a nontrivial solution, then the range of the matrix operator is not $\mathbb{R}^{n}$.

h. If $T_A$ and $T_B$ are matrix operators on $\mathbb{R}^{n}$, then $T_A(T_B(\mathbf{x})) = T_B(T_A(\mathbf{x}))$ for every vector $\mathbf{x}$ in $\mathbb{R}^{n}$.

i. The kernel of a matrix transformation $T_A : \mathbb{R}^{n} \to \mathbb{R}^{m}$ is the same as the null space of $A$.

j. If there is a nonzero vector in the kernel of the matrix operator $T_A : \mathbb{R}^{n} \to \mathbb{R}^{n}$, then this operator is not one-to-one.

## Hint

Use Theorems 8.1.4, 8.2.1, and 8.2.2, and look for counterexamples for the false claims.

## Solution

**a. True.** This is the definition of one-to-one.

**b. True.** This is the equivalent characterization following Definition 1.

**c. True.** This is Exercise 45.

**d. True.** An invertible $T$ is one-to-one, so $\ker(T) = \{0\}$ by Theorem 8.2.1.

**e. False.** The projection onto the $x$-axis is not one-to-one (its kernel is the $y$-axis), so it has no inverse $T^{-1}$ on $\mathbb{R}^{2}$.

**f. True.** If $T_1(\mathbf{u}) = T_1(\mathbf{v})$ with $\mathbf{u} \neq \mathbf{v}$, then $T_2(T_1(\mathbf{u})) = T_2(T_1(\mathbf{v}))$.

**g. True.** A nontrivial null space means $\operatorname{rank}(A) < n$, so the column space is a proper subspace of $\mathbb{R}^{n}$.

**h. False.** $T_A \circ T_B = T_{AB}$ while $T_B \circ T_A = T_{BA}$, and matrix products do not commute in general. For example $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$ give $AB \neq BA$.

**i. True.** Both consist of the solutions of $A\mathbf{x} = \mathbf{0}$.

**j. True.** This is Theorem 8.2.1.
