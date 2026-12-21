---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that the characteristic polynomial of some matrix $A$ is found to be $p(\lambda)=(\lambda-1)(\lambda-3)^2(\lambda-4)^3$. In each part, answer the question and explain your reasoning.

(a) What is the size of $A$?
(b) Is $A$ invertible?
(c) How many eigenspaces does $A$ have?

## Hint

The degree gives the size, $p(0)$ gives the determinant up to sign, and each distinct root gives one eigenspace.

## Solution

(a) The characteristic polynomial of an $n\times n$ matrix has degree $n$. Here $p$ has degree $1+2+3=6$, so $A$ is a $6\times 6$ matrix.

(b) Yes. The determinant is $p(0)$ up to sign: for $n=6$,

$$\det(A)=(-1)^6p(0)=p(0)=(-1)(-3)^2(-4)^3=(-1)(9)(-64)=576\ne 0.$$

Equivalently, $0$ is not a root of $p$, so $0$ is not an eigenvalue and $A$ is invertible.

(c) The eigenvalues of $A$ are the distinct roots of $p$, namely $1$, $3$ and $4$. Each distinct eigenvalue has exactly one eigenspace (its null space), so $A$ has $3$ eigenspaces. Their dimensions are at most $1$, $2$ and $3$ respectively, but the number of eigenspaces is $3$.
