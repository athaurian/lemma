---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

In each part, show that the stated set of polynomials is a subspace of $P_n$ and find a basis for it.

(a) All polynomials in $P_n$ such that $p(-x) = p(x)$.

(b) All polynomials in $P_n$ such that $p(0) = p(1)$.

## Hint

For (a), compare the coefficients of $x^k$ on both sides. For (b), the condition is one linear equation on the coefficients of $p$.

## Solution

(a) The condition $p(-x) = p(x)$ says that $p$ is an even function, so only even powers occur. If $p$ and $q$ satisfy the condition, then

$$(p+q)(-x) = p(-x) + q(-x) = p(x) + q(x) = (p+q)(x),$$

and $(kp)(-x) = k\,p(-x) = k\,p(x) = (kp)(x)$. The zero polynomial satisfies it too, so the set is a subspace.

A polynomial $p = a_0 + a_1 x + \cdots + a_n x^n$ satisfies $p(-x) = p(x)$ exactly when $a_k = 0$ for every odd $k$. So the set has basis

$$1, x^2, x^4, \ldots, x^{2\lfloor n/2 \rfloor},$$

and its dimension is $\lfloor n/2 \rfloor + 1$.

(b) The condition $p(0) = p(1)$ is preserved by sums and scalar multiples: if $p(0) = p(1)$ and $q(0) = q(1)$, then $(p+q)(0) = p(0) + q(0) = p(1) + q(1) = (p+q)(1)$, and similarly for $kp$. The zero polynomial satisfies it, so the set is a subspace.

Write $p = a_0 + a_1 x + \cdots + a_n x^n$. Then $p(0) = a_0$ and $p(1) = a_0 + a_1 + \cdots + a_n$, so the condition is

$$a_1 + a_2 + \cdots + a_n = 0.$$

This is one nontrivial linear equation on the $n + 1$ coefficients, so the subspace has dimension $n$ for $n \ge 1$ (and dimension $1$ for $n = 0$). A basis is

$$1, \quad x - x^2, \quad x^2 - x^3, \quad \ldots, \quad x^{n-1} - x^n.$$

Indeed $1$ and each $x^k - x^{k+1}$ satisfy $p(0) = p(1)$ (both sides are $0$ for the latter), and these $n$ polynomials have distinct degrees $0, 2, 3, \ldots, n$ after the constant, so they are linearly independent.
