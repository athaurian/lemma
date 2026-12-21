---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q36"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.20 (Internet Search Engines)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1020"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 726 / book p. 712)"
rubric_files: []
has_diagram: false
---

## Problem

By using the fact that a matrix and its transpose have the same set of eigenvalues, show that any transition probability matrix (a square matrix with nonnegative entries, all of whose column sums are 1) has the eigenvalue 1.

## Hint

For a matrix with column sums $1$, the transpose has row sums $1$, so it has $(1, 1, \ldots, 1)^T$ as an eigenvector.

## Solution

Let $B$ be a transition probability matrix, so $B$ has nonnegative entries and every column sums to $1$. Let $\mathbf{1} = (1, 1, \ldots, 1)^T$. The $i$th entry of $B^T\mathbf{1}$ is the sum of the $i$th row of $B^T$, that is, the sum of the $i$th column of $B$, which is $1$. Hence
$$B^T\mathbf{1} = \mathbf{1},$$
so $1$ is an eigenvalue of $B^T$ with eigenvector $\mathbf{1}$.

A matrix and its transpose have the same characteristic polynomial, $\det(\lambda I - B^T) = \det((\lambda I - B)^T) = \det(\lambda I - B)$, hence the same eigenvalues. Therefore $1$ is also an eigenvalue of $B$.
