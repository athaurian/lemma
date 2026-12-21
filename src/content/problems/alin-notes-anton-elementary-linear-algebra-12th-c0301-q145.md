---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 145
question_label: "5.2 Exercise 39"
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

Let $A$ be an $n \times n$ matrix, and let $q(A)$ be the matrix

$$q(A) = a_n A^n + a_{n-1}A^{n-1} + \cdots + a_1 A + a_0 I_n$$

a. Prove that if $B = P^{-1}AP$, then $q(B) = P^{-1}q(A)P$.
b. Prove that if $A$ is diagonalizable, then so is $q(A)$.

## Hint

For part (a), first show $B^k = P^{-1}A^kP$ by induction. For part (b), evaluate $q$ on a diagonal matrix.

## Solution

a. We first show that

$$B^k = P^{-1}A^kP \qquad \text{for every } k \ge 0.$$

For $k = 0$ this says $I = P^{-1}IP$, which is true. If it holds for $k$, then

$$B^{k+1} = B^kB = (P^{-1}A^kP)(P^{-1}AP) = P^{-1}A^{k+1}P.$$

By induction the claim holds for all $k$. Therefore

$$q(B) = \sum_{k=0}^{n} a_k B^k = \sum_{k=0}^{n} a_k P^{-1}A^kP = P^{-1}\left(\sum_{k=0}^{n} a_k A^k\right)P = P^{-1}q(A)P.$$

b. If $A$ is diagonalizable, then $A = PDP^{-1}$ with $D$ diagonal. By part (a) with this $P$,

$$q(A) = P\,q(D)\,P^{-1}.$$

If $D = \operatorname{diag}(d_1, \ldots, d_n)$, then $D^k = \operatorname{diag}(d_1^k, \ldots, d_n^k)$ and

$$q(D) = \operatorname{diag}\left(q(d_1), \ldots, q(d_n)\right),$$

which is diagonal. Hence $q(A)$ is similar to a diagonal matrix, so $q(A)$ is diagonalizable.
