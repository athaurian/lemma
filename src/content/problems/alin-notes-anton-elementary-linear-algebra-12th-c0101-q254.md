---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q254"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 146)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be an $n \times n$ matrix, and let $B$ be the matrix that results when the rows of $A$ are written in reverse order. State a theorem that describes how $\det(A)$ and $\det(B)$ are related.

## Hint

Count how many row interchanges are needed to reverse the order of the rows.

## Solution

Theorem: if $B$ is obtained from an $n \times n$ matrix $A$ by writing the rows in reverse order, then

$$\det(B) = (-1)^{\lfloor n/2 \rfloor}\det(A) = (-1)^{n(n-1)/2}\det(A).$$

Proof: reversing $n$ rows is achieved by the interchanges

$$R_{1} \leftrightarrow R_{n}, \quad R_{2} \leftrightarrow R_{n-1}, \quad \ldots,$$

which number $\lfloor n/2 \rfloor$ in total. Each interchange multiplies the determinant by $-1$, so

$$\det(B) = (-1)^{\lfloor n/2 \rfloor}\det(A).$$

The two exponents agree because $n(n-1)/2$ and $\lfloor n/2 \rfloor$ have the same parity. For example, $n = 4$ needs two interchanges, so $\det(B) = \det(A)$, while $n = 3$ needs one interchange, so $\det(B) = -\det(A)$.
