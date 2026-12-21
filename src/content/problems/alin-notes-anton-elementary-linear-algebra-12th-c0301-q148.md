---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 148
question_label: "5.2 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: ["false", "true", "true", "false", "true", "true", "true", "true", "true"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In parts (a)–(i) determine whether the statement is true or false, and justify your answer.

a. An $n \times n$ matrix with fewer than $n$ distinct eigenvalues is not diagonalizable.
b. An $n \times n$ matrix with fewer than $n$ linearly independent eigenvectors is not diagonalizable.
c. If $A$ and $B$ are similar $n \times n$ matrices, then there exists an invertible $n \times n$ matrix $P$ such that $PA = BP$.
d. If $A$ is diagonalizable, then there is a unique matrix $P$ such that $P^{-1}AP$ is diagonal.
e. If $A$ is diagonalizable and invertible, then $A^{-1}$ is diagonalizable.
f. If $A$ is diagonalizable, then $A^T$ is diagonalizable.
g. If there is a basis for $\mathbb{R}^n$ consisting of eigenvectors of an $n \times n$ matrix $A$, then $A$ is diagonalizable.
h. If every eigenvalue of a matrix $A$ has algebraic multiplicity $1$, then $A$ is diagonalizable.
i. If $0$ is an eigenvalue of a matrix $A$, then $A^2$ is singular.

## Hint

Recall that an $n \times n$ matrix is diagonalizable exactly when it has $n$ linearly independent eigenvectors, and test each sweeping statement against a small example such as the identity matrix.

## Solution

a. False. The identity matrix $I_n$ has only one distinct eigenvalue, yet it is already diagonal.

b. True. By Theorem 5.2.1, an $n \times n$ matrix is diagonalizable if and only if it has $n$ linearly independent eigenvectors.

c. True. If $B = Q^{-1}AQ$, take $P = Q^{-1}$. Then

$$PA = Q^{-1}A = Q^{-1}(QBQ^{-1}) = BQ^{-1} = BP.$$

d. False. If $P$ works, then so does $cP$ for every nonzero scalar $c$, and the columns of $P$ can also be reordered. For $A = I$, every invertible $P$ gives $P^{-1}AP = I$.

e. True. If $A = PDP^{-1}$ with $D$ diagonal and invertible, then

$$A^{-1} = PD^{-1}P^{-1},$$

and $D^{-1}$ is diagonal.

f. True. If $A = PDP^{-1}$, then

$$A^T = (P^{-1})^T D P^T = \left((P^T)^{-1}\right) D P^T,$$

and $P^T$ is invertible, so $A^T$ is diagonalizable.

g. True. This is exactly the definition: if $\mathbf{v}_1, \ldots, \mathbf{v}_n$ is a basis of eigenvectors, then $P = [\mathbf{v}_1 \, \cdots \, \mathbf{v}_n]$ is invertible and $P^{-1}AP$ is diagonal.

h. True. An eigenvalue of algebraic multiplicity $1$ has geometric multiplicity at least $1$ and at most $1$, so all multiplicities agree and the matrix is diagonalizable.

i. True. If $0$ is an eigenvalue, then $\det(A) = 0$. Hence $\det(A^2) = \det(A)^2 = 0$, so $A^2$ is singular.
