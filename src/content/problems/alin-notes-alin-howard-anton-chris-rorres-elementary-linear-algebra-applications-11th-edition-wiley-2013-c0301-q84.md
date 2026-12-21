---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q84"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

37. Prove that the characteristic polynomial of an $n\times n$ matrix $A$ has degree $n$ and that the coefficient of $\lambda^n$ in that polynomial is $1$.

## Hint

Expand $\det(\lambda I-A)$ using the permutation formula for the determinant.

## Solution

By the permutation formula for the determinant,

$$\det(\lambda I-A)=\sum_{\sigma}\operatorname{sgn}(\sigma)\prod_{i=1}^{n}(\lambda I-A)_{i,\sigma(i)},$$

where the sum runs over all permutations $\sigma$ of $\{1,\dots,n\}$.

Consider one permutation $\sigma$. If $\sigma(i)\neq i$, then the factor $(\lambda I-A)_{i,\sigma(i)}=-a_{i,\sigma(i)}$ is a constant, independent of $\lambda$. Only the diagonal factors $(\lambda I-A)_{ii}=\lambda-a_{ii}$ depend on $\lambda$, and each has degree $1$.

- For the identity permutation, every factor is diagonal, and the product is $\prod_{i=1}^{n}(\lambda-a_{i,i})$, a polynomial of degree $n$ with leading coefficient $1$.
- For any other permutation $\sigma$, at least two indices satisfy $\sigma(i)\neq i$ (a permutation that moves one index must move at least one more). Hence at least two factors are constants, and the product has degree at most $n-2$.

Therefore the degree-$n$ term of $\det(\lambda I-A)$ comes only from the identity permutation. It is $\lambda^n$, so the characteristic polynomial has degree $n$ and the coefficient of $\lambda^n$ is $1$.
