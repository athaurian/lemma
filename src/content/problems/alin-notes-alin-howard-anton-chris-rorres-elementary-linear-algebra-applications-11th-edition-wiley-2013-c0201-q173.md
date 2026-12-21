---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 173
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove that for every positive integer $n$, one can find $n + 1$ linearly independent vectors in $F(-\infty, \infty)$. [Hint: Look for polynomials.]

(b) Use the result in part (a) to prove that $F(-\infty, \infty)$ is infinite-dimensional.

(c) Prove that $C(-\infty, \infty)$, $C^m(-\infty, \infty)$, and $C^\infty(-\infty, \infty)$ are infinite-dimensional.

## Hint

The polynomials $1, x, \ldots, x^n$ are linearly independent, since a nonzero polynomial of degree at most $n$ has at most $n$ roots.

## Solution

(a) The polynomials $1, x, x^2, \ldots, x^n$ lie in $F(-\infty, \infty)$. If
$$c_0 + c_1x + \cdots + c_nx^n = 0$$
for all $x$, then the polynomial is identically zero, so all its coefficients are zero (a nonzero polynomial of degree at most $n$ has at most $n$ roots). Hence these $n + 1$ vectors are linearly independent.

(b) If $F(-\infty, \infty)$ were $n$-dimensional, no set of more than $n$ vectors could be linearly independent (Theorem 4.5.2a), contradicting part (a) with $n + 1$ vectors. Hence it is infinite-dimensional.

(c) Every polynomial is continuous and has continuous derivatives of all orders, so $P_\infty$ is a subspace of each of $C(-\infty, \infty)$, $C^m(-\infty, \infty)$, and $C^\infty(-\infty, \infty)$. Since $P_\infty$ is infinite-dimensional (parts (a)-(b)), each larger space is infinite-dimensional (Exercise 31).
