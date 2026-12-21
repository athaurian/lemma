---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q133"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 133
question_label: "5.2 Exercise 27"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the characteristic polynomial of some matrix $A$ is found to be $p(\lambda) = (\lambda - 1)(\lambda - 3)^2(\lambda - 4)^3$. In each part, answer the question and explain your reasoning.

a. What can you say about the dimensions of the eigenspaces of $A$?
b. What can you say about the dimensions of the eigenspaces if you know that $A$ is diagonalizable?
c. If $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is a linearly independent set of eigenvectors of $A$, all of which correspond to the same eigenvalue of $A$, what can you say about that eigenvalue?

## Hint

For an eigenvalue of algebraic multiplicity $m$, the eigenspace dimension is between $1$ and $m$, with equality for every eigenvalue exactly when $A$ is diagonalizable.

## Solution

The characteristic polynomial has degree $6$, so $A$ is $6 \times 6$. Its eigenvalues are $1$ (algebraic multiplicity $1$), $3$ (algebraic multiplicity $2$), and $4$ (algebraic multiplicity $3$).

a. Every eigenspace has dimension at least $1$ and at most the algebraic multiplicity of its eigenvalue, so $\dim E_1 = 1$, $1 \le \dim E_3 \le 2$, and $1 \le \dim E_4 \le 3$.

b. If $A$ is diagonalizable, then for every eigenvalue the geometric multiplicity equals the algebraic multiplicity, so

$$\dim E_1 = 1, \qquad \dim E_3 = 2, \qquad \dim E_4 = 3.$$

c. Three linearly independent eigenvectors with the same eigenvalue $\lambda$ span a subspace of $E_\lambda$ of dimension $3$, so the geometric multiplicity of $\lambda$ is at least $3$. The algebraic multiplicity is at least the geometric multiplicity, and among $1$, $3$, $4$ only $\lambda = 4$ has algebraic multiplicity at least $3$. Hence that common eigenvalue must be $\lambda = 4$.
