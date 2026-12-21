---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 154
question_label: "4.8 True-False Exercises (TF)"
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
  - "false"
  - "false"
  - "false"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(j) determine whether the statement is true or false, and justify your answer.

a. The span of $\mathbf{v}_1, \ldots, \mathbf{v}_n$ is the column space of the matrix whose column vectors are $\mathbf{v}_1, \ldots, \mathbf{v}_n$.

b. The column space of a matrix $A$ is the set of solutions of $A\mathbf{x} = \mathbf{b}$.

c. If $R$ is the reduced row echelon form of $A$, then those column vectors of $R$ that contain the leading 1's form a basis for the column space of $A$.

d. The set of nonzero row vectors of a matrix $A$ is a basis for the row space of $A$.

e. If $A$ and $B$ are $n \times n$ matrices that have the same row space, then $A$ and $B$ have the same column space.

f. If $E$ is an $m \times m$ elementary matrix and $A$ is an $m \times n$ matrix, then the null space of $EA$ is the same as the null space of $A$.

g. If $E$ is an $m \times m$ elementary matrix and $A$ is an $m \times n$ matrix, then the row space of $EA$ is the same as the row space of $A$.

h. If $E$ is an $m \times m$ elementary matrix and $A$ is an $m \times n$ matrix, then the column space of $EA$ is the same as the column space of $A$.

i. The system $A\mathbf{x} = \mathbf{b}$ is inconsistent if and only if $\mathbf{b}$ is not in the column space of $A$.

j. There is an invertible matrix $A$ and a singular matrix $B$ such that the row spaces of $A$ and $B$ are the same.

## Hint

Recall that row operations preserve the row space and the null space, but not the column space, and that a spanning set need not be a basis.

## Solution

**a. True.** This is the definition of the column space.

**b. False.** The column space is the set of vectors $\mathbf{b}$ for which $A\mathbf{x} = \mathbf{b}$ is consistent. When $\mathbf{b} \neq \mathbf{0}$ the solution set is not even a subspace.

**c. False.** Those columns of $R$ form a basis for the column space of $R$. It is the corresponding columns of $A$ that form a basis for the column space of $A$, since row operations can change the column space.

**d. False.** The nonzero rows span the row space but need not be independent. For $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ the nonzero rows are dependent.

**e. False.** $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$ have the same row space (spanned by $(1,0)$), but their column spaces are spanned by $(1,0)$ and by $(1,1)$, respectively.

**f. True.** $E$ is invertible, so $EA\mathbf{x} = \mathbf{0}$ if and only if $A\mathbf{x} = \mathbf{0}$.

**g. True.** Left multiplication by $E$ is an elementary row operation, which does not change the row space (Theorem 4.8.3a).

**h. False.** For $A = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ and $E = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ (add row 2 to row 1), $EA = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. The column spaces are spanned by $(0,1)$ and $(1,1)$, which are different.

**i. True.** This is Theorem 4.8.1.

**j. False.** An invertible $A$ has row space all of $\mathbb{R}^n$, whereas a singular $B$ has rank less than $n$ and hence a row space of dimension less than $n$.
