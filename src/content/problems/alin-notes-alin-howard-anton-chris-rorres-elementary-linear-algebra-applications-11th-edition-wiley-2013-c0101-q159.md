---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 748, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $A$ be an $n \times n$ matrix, and let $B$ be the matrix that results when the rows of $A$ are written in reverse order. State a theorem that describes how $\det(A)$ and $\det(B)$ are related.

## Hint

Count how many row interchanges are needed to reverse the order of the rows.

## Solution

Theorem: If $B$ is obtained from an $n \times n$ matrix $A$ by writing the rows in reverse order, then
$$\det(B) = (-1)^{\lfloor n/2 \rfloor}\det(A) = (-1)^{n(n-1)/2}\det(A).$$

Proof: reversing $n$ rows is achieved by the interchanges
$$R_1 \leftrightarrow R_n, \quad R_2 \leftrightarrow R_{n-1}, \quad \ldots$$
which number $\lfloor n/2 \rfloor$ in total. Each interchange multiplies the determinant by $-1$, so
$$\det(B) = (-1)^{\lfloor n/2 \rfloor}\det(A).$$
The exponents agree because $n(n-1)/2$ and $\lfloor n/2 \rfloor$ have the same parity. For example, $n = 4$ needs two interchanges, so $\det(B) = \det(A)$, while $n = 3$ needs one interchange, so $\det(B) = -\det(A)$.

## Rubric Notes

Official answer (Answers to Exercises, page 748): $\det(B) = (-1)^{n/2}\det(A)$.

[Verification Note: for odd $n$ the printed exponent $n/2$ is not an integer. Reversing the rows takes $\lfloor n/2 \rfloor$ interchanges, so the relation is $\det(B) = (-1)^{\lfloor n/2 \rfloor}\det(A) = (-1)^{n(n-1)/2}\det(A)$, which agrees with the printed formula for even $n$.]
