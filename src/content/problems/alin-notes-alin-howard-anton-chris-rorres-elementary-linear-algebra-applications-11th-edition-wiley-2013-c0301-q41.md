---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-supp4"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q41.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Show that the set of all polynomials in $P_n$ that have a horizontal tangent at $x = 0$ is a subspace of $P_n$. Find a basis for this subspace.

## Hint

A horizontal tangent at $x = 0$ means $p'(0) = 0$. Differentiation is linear, and for $p = a_0 + a_1 x + \cdots + a_n x^n$ the derivative at $0$ is $a_1$.

## Solution

Let $S$ be the set of polynomials in $P_n$ with a horizontal tangent at $x = 0$, that is, with $p'(0) = 0$. If $p, q \in S$ and $k$ is a scalar, then

$$(p + q)'(0) = p'(0) + q'(0) = 0, \qquad (kp)'(0) = k\,p'(0) = 0,$$

and the zero polynomial has derivative $0$ at $x = 0$. Hence $S$ is a subspace of $P_n$.

For $p = a_0 + a_1 x + a_2 x^2 + \cdots + a_n x^n$ we have $p'(x) = a_1 + 2a_2 x + \cdots$, so $p'(0) = a_1$. Thus $S$ consists exactly of the polynomials with $a_1 = 0$, and a basis is

$$1, \quad x^2, \quad x^3, \quad \ldots, \quad x^n.$$

These polynomials lie in $S$ and are linearly independent (they have distinct degrees), and every $p \in S$ is a combination of them. So $S$ has dimension $n$ for $n \ge 1$, and dimension $1$ when $n = 0$ (basis just $1$).
