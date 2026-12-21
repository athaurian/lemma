---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q045"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 45
question_label: "4.9 True-False Exercises (TF)"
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
correct_choice: ["false", "true", "false", "false", "true", "false", "false", "false", "true", "false"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)-(j) determine whether the statement is true or false, and justify your answer.

a. Either the row vectors or the column vectors of a square matrix are linearly independent.

b. A matrix with linearly independent row vectors and linearly independent column vectors is square.

c. The nullity of a nonzero $m \times n$ matrix is at most $m$.

d. Adding one additional column to a matrix increases its rank by one.

e. The nullity of a square matrix with linearly dependent rows is at least one.

f. If $A$ is square and $A\mathbf{x} = \mathbf{b}$ is inconsistent for some vector $\mathbf{b}$, then the nullity of $A$ is zero.

g. If a matrix $A$ has more rows than columns, then the dimension of the row space is greater than the dimension of the column space.

h. If $\operatorname{rank}(A^T) = \operatorname{rank}(A)$, then $A$ is square.

i. There is no $3 \times 3$ matrix whose row space and null space are both lines in 3-space.

j. If $V$ is a subspace of $\mathbb{R}^n$ and $W$ is a subspace of $V$, then $W^\perp$ is a subspace of $V^\perp$.

## Hint

Test each statement against a small counterexample, or against the dimension theorem $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$ and the fact that $\operatorname{rank}(A) = \operatorname{rank}(A^T)$.

## Solution

**a. False.** For the square matrix $\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$ both the rows and the columns are linearly dependent.

**b. True.** If the rows are independent, the rank equals the number of rows, and if the columns are independent, the rank equals the number of columns. Since the rank is the same, the matrix has equally many rows and columns, so it is square.

**c. False.** The nullity is at most $n$, not $m$. The nonzero $2 \times 5$ matrix $\begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$ has rank 1 and nullity 4, which is greater than $m = 2$.

**d. False.** Adding a column that is a linear combination of the existing columns does not change the rank, for example adding $\begin{bmatrix} 0 \\ 0 \end{bmatrix}$ to $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$.

**e. True.** Linearly dependent rows mean the rank is less than the number $n$ of rows, so $\operatorname{nullity}(A) = n - \operatorname{rank}(A) \ge 1$.

**f. False.** If $A$ were invertible, $A\mathbf{x} = \mathbf{b}$ would be consistent for every $\mathbf{b}$. Since it is inconsistent for some $\mathbf{b}$, $A$ is singular and its nullity is at least one, not zero.

**g. False.** The row space and the column space always have the same dimension, the rank, whatever the shape of $A$.

**h. False.** $\operatorname{rank}(A^T) = \operatorname{rank}(A)$ holds for every matrix, for example for the $2 \times 3$ matrix $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$, which is not square.

**i. True.** If the row space is a line, then $\operatorname{rank}(A) = 1$, so the null space has dimension $3 - 1 = 2$, a plane, not a line. So the two cannot both be lines.

**j. False.** Since $W \subseteq V$, every vector orthogonal to all of $V$ is orthogonal to all of $W$, so $V^\perp$ is a subspace of $W^\perp$, which is the reverse of the claim. For example with $V = \mathbb{R}^2$ and $W$ the $x$-axis, $W^\perp$ is the $y$-axis while $V^\perp = \{\mathbf{0}\}$, and the $y$-axis is not a subspace of $\{\mathbf{0}\}$.
