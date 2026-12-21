---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 40
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 316 / book p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

(a) If $A$ is a square matrix and $Ax=\lambda x$ for some nonzero scalar $\lambda$, then $x$ is an eigenvector of $A$.

(b) If $\lambda$ is an eigenvalue of a matrix $A$, then the linear system $(\lambda I-A)x=0$ has only the trivial solution.

(c) If the characteristic polynomial of a matrix $A$ is $p(\lambda)=\lambda^2+1$, then $A$ is invertible.

(d) If $\lambda$ is an eigenvalue of a matrix $A$, then the eigenspace of $A$ corresponding to $\lambda$ is the set of eigenvectors of $A$ corresponding to $\lambda$.

(e) The eigenvalues of a matrix $A$ are the same as the eigenvalues of the reduced row echelon form of $A$.

(f) If $0$ is an eigenvalue of a matrix $A$, then the set of columns of $A$ is linearly independent.

## Hint

Check each claim against the definitions: an eigenvector must be nonzero, an eigenvalue makes $\lambda I-A$ singular, and the constant term of the characteristic polynomial determines invertibility.

## Solution

(a) False. An eigenvector must be nonzero. For example, with $A=I$ and $\lambda=1$, the zero vector satisfies $A\cdot 0=1\cdot 0$, but $0$ is not an eigenvector.

(b) False. By definition of an eigenvalue there is a nonzero vector $x$ with $Ax=\lambda x$, that is, $(\lambda I-A)x=0$. So the system has a nontrivial solution (indeed $\lambda I-A$ is singular).

(c) True. The determinant is the constant term up to sign. Since $A$ is $2\times 2$, $\det(A)=p(0)=1\ne 0$. Equivalently, $0$ is not a root of $p$, so $0$ is not an eigenvalue and $A$ is invertible.

(d) False. The eigenspace is the null space of $\lambda I-A$, which contains the zero vector as well as all eigenvectors for $\lambda$. The set of eigenvectors excludes $0$, so it is not the eigenspace (and it is not a subspace).

(e) False. For example, $A=\begin{bmatrix}2&0\\0&1\end{bmatrix}$ has eigenvalues $2$ and $1$, while its reduced row echelon form is $\begin{bmatrix}1&0\\0&1\end{bmatrix}$, whose only eigenvalue is $1$ (with multiplicity $2$).

(f) False. If $0$ is an eigenvalue, then $A$ is singular, so its columns are linearly dependent. Concretely, $A=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ has eigenvalue $0$, and its columns are equal, hence dependent.
