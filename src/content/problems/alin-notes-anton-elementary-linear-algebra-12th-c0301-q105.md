---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 105
question_label: "5.1 True-False Exercises (TF)"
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
correct_choice: ["false", "false", "true", "false", "false", "false"]
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

a. If $A$ is a square matrix and $A\mathbf{x} = \lambda\mathbf{x}$ for some nonzero scalar $\lambda$, then $\mathbf{x}$ is an eigenvector of $A$.

b. If $\lambda$ is an eigenvalue of a matrix $A$, then the linear system $(\lambda I - A)\mathbf{x} = \mathbf{0}$ has only the trivial solution.

c. If the characteristic polynomial of a matrix $A$ is $p(\lambda) = \lambda^{2} + 1$ then $A$ is invertible.

d. If $\lambda$ is an eigenvalue of a matrix $A$, then the eigenspace of $A$ corresponding to $\lambda$ is the set of eigenvectors of $A$ corresponding to $\lambda$.

e. The eigenvalues of a matrix $A$ are the same as the eigenvalues of the reduced row echelon form of $A$.

f. If $0$ is an eigenvalue of a matrix $A$, then the set of columns of $A$ is linearly independent.

## Hint

For each statement check the definition of eigenvector (a nonzero vector with $A\mathbf{x} = \lambda\mathbf{x}$) and whether row operations preserve eigenvalues.

## Solution

**a. False.** The definition requires $\mathbf{x} \neq \mathbf{0}$. For example, if $\mathbf{x} = \mathbf{0}$, then $A\mathbf{x} = \lambda\mathbf{x}$ holds for every $\lambda$, but $\mathbf{0}$ is not an eigenvector.

**b. False.** If $\lambda$ is an eigenvalue, then $\lambda I - A$ is singular, so $(\lambda I - A)\mathbf{x} = \mathbf{0}$ has nontrivial solutions, namely the eigenvectors for $\lambda$.

**c. True.** For a $2 \times 2$ matrix $A$, $p(0) = \det(-A) = \det(A)$, so $\det(A) = 1 \neq 0$ and $A$ is invertible. Equivalently, $0$ is not a root of $p(\lambda) = \lambda^{2} + 1$.

**d. False.** The eigenspace is the set of all eigenvectors together with $\mathbf{0}$, that is, a subspace. The set of eigenvectors alone excludes $\mathbf{0}$.

**e. False.** Row operations preserve the row space and rank but not eigenvalues. For example, $A = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$ has eigenvalues $2$ and $3$, while its reduced row echelon form is $I$, whose only eigenvalue is $1$.

**f. False.** If $0$ is an eigenvalue, then $A$ is singular, so its columns are linearly dependent.
