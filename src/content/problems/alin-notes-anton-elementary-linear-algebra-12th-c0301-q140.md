---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 140
question_label: "5.2 Exercise 34"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 3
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

If $P$ is a fixed $n \times n$ matrix, then the similarity transformation

$$A \to P^{-1}AP$$

can be viewed as an operator $S_P(A) = P^{-1}AP$ on the vector space $M_{nn}$ of $n \times n$ matrices.

a. Show that $S_P$ is a linear operator.
b. Find the kernel of $S_P$.
c. Find the rank of $S_P$.

## Hint

$S_P$ is linear because matrix multiplication distributes over addition. For the kernel, multiply $P^{-1}AP = 0$ by $P$ on the left and by $P^{-1}$ on the right.

## Solution

a. For $A, B \in M_{nn}$ and a scalar $k$:

$$S_P(A + B) = P^{-1}(A + B)P = P^{-1}AP + P^{-1}BP = S_P(A) + S_P(B),$$

$$S_P(kA) = P^{-1}(kA)P = k\,P^{-1}AP = k\,S_P(A).$$

Also $S_P$ maps $M_{nn}$ into $M_{nn}$, so it is a linear operator.

b. The kernel consists of the matrices $A$ with $S_P(A) = 0$:

$$P^{-1}AP = 0 \iff AP = 0 \iff A = 0,$$

where the last step uses that $P$ is invertible (multiply $AP = 0$ on the right by $P^{-1}$). Hence

$$\ker(S_P) = \{0\}.$$

c. By the rank-plus-nullity theorem on $M_{nn}$, whose dimension is $n^2$,

$$\operatorname{rank}(S_P) = \dim M_{nn} - \operatorname{nullity}(S_P) = n^2 - 0 = n^2.$$

Equivalently, $S_P$ is invertible with inverse $S_{P^{-1}}$.
