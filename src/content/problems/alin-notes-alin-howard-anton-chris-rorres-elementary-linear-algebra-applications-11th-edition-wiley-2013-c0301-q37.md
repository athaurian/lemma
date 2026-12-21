---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 303 / book p. 289)"
rubric_files: []
has_diagram: false
---

## Problem

Must a basis for $P_n$ contain a polynomial of degree $k$ for each $k = 0, 1, 2, \ldots, n$? Justify your answer.

## Hint

If no basis polynomial had degree $k$, all of them would lie in the subspace of polynomials whose $x^k$ coefficient is zero. Compare dimensions.

## Solution

Yes.

The space $P_n$ has dimension $n + 1$. Suppose a basis $B$ of $P_n$ contained no polynomial of degree exactly $k$ for some $k$ with $0 \le k \le n$. Every element of $B$ then lies in

$$U_k = \{p \in P_n : \text{the coefficient of } x^k \text{ in } p \text{ is } 0\}.$$

The space $U_k$ is spanned by the $n$ monomials $1, x, \ldots, x^{k-1}, x^{k+1}, \ldots, x^n$, so $\dim U_k = n$.

A basis of $P_n$ has $n + 1$ elements, but all of them lie in the $n$-dimensional space $U_k$. That is impossible: any set of $n+1$ vectors in an $n$-dimensional space is linearly dependent, while the elements of a basis are linearly independent.

Therefore every basis of $P_n$ contains at least one polynomial of each degree $k = 0, 1, \ldots, n$.
