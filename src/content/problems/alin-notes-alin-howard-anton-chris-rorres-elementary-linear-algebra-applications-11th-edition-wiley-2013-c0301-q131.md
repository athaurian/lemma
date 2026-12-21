---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 42
question_label: "TF"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 327 / book p. 313)"
rubric_files: []
has_diagram: false
---

## Problem

True-False Exercises

TF. In parts (a)–(i) determine whether the statement is true or false, and justify your answer.

(a) An $n\times n$ matrix with fewer than $n$ distinct eigenvalues is not diagonalizable.

(b) An $n\times n$ matrix with fewer than $n$ linearly independent eigenvectors is not diagonalizable.

(c) If $A$ and $B$ are similar $n\times n$ matrices, then there exists an invertible $n\times n$ matrix $P$ such that $PA=BP$.

(d) If $A$ is diagonalizable, then there is a unique matrix $P$ such that $P^{-1}AP$ is diagonal.

(e) If $A$ is diagonalizable and invertible, then $A^{-1}$ is diagonalizable.

(f) If $A$ is diagonalizable, then $A^{T}$ is diagonalizable.

(g) If there is a basis for $\mathbb{R}^n$ consisting of eigenvectors of an $n\times n$ matrix $A$, then $A$ is diagonalizable.

(h) If every eigenvalue of a matrix $A$ has algebraic multiplicity $1$, then $A$ is diagonalizable.

(i) If $0$ is an eigenvalue of a matrix $A$, then $A^{2}$ is singular.

## Hint

Recall that $A$ is diagonalizable exactly when it has $n$ linearly independent eigenvectors, and use counterexamples for the false statements.

## Solution

(a) False. The identity matrix $I_n$ has only one distinct eigenvalue, yet it is diagonal and hence diagonalizable. Repeated eigenvalues do not prevent diagonalizability.

(b) True. An $n\times n$ matrix is diagonalizable exactly when it has $n$ linearly independent eigenvectors. Fewer than $n$ means there is no basis of eigenvectors, hence $A$ is not diagonalizable.

(c) True. Similarity is symmetric: if $B=Q^{-1}AQ$, then $A=QBQ^{-1}=(Q^{-1})^{-1}BQ^{-1}$. Set $P=Q^{-1}$. Then $A=P^{-1}BP$, which is equivalent to $PA=BP$.

(d) False. $P$ is never unique when it exists: if $P^{-1}AP$ is diagonal, then so is $(cP)^{-1}A(cP)$ for every nonzero scalar $c$, and the columns may be reordered or rescaled. For $A=I$, every invertible $P$ gives $P^{-1}AP=I$.

(e) True. If $A=PDP^{-1}$ with $D$ diagonal, then $A^{-1}=PD^{-1}P^{-1}$, and $D^{-1}$ is diagonal.

(f) True. If $A=PDP^{-1}$, then $A^{T}=(P^{-1})^{T}DP^{T}=QDQ^{-1}$ with $Q=(P^{-1})^{T}$ invertible, so $A^{T}$ is diagonalizable.

(g) True. If $\{\mathbf{v}_1,\dots,\mathbf{v}_n\}$ is a basis of eigenvectors and $P=[\mathbf{v}_1\ \cdots\ \mathbf{v}_n]$, then $P$ is invertible and $P^{-1}AP=\text{diag}(\lambda_1,\dots,\lambda_n)$.

(h) True. If every eigenvalue has algebraic multiplicity $1$, then each geometric multiplicity, being at least $1$ and at most the algebraic multiplicity, equals $1$ as well. Hence there are $n$ linearly independent eigenvectors and $A$ is diagonalizable.

(i) True. If $0$ is an eigenvalue, then $\det A=0$. Hence $\det(A^{2})=(\det A)^{2}=0$, so $A^{2}$ is singular.
