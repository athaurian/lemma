---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 37
question_label: "3"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 200)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Use Theorem 4.2.1 to determine which of the following are subspaces of $P_3$.

(a) All polynomials $a_0 + a_1x + a_2x^2 + a_3x^3$ for which $a_0 = 0$.

(b) All polynomials $a_0 + a_1x + a_2x^2 + a_3x^3$ for which $a_0 + a_1 + a_2 + a_3 = 0$.

(c) All polynomials of the form $a_0 + a_1x + a_2x^2 + a_3x^3$ in which $a_0$, $a_1$, $a_2$, and $a_3$ are rational numbers.

(d) All polynomials of the form $a_0 + a_1x$, where $a_0$ and $a_1$ are real numbers.

## Hint

Check closure under addition and scalar multiplication. For (c), try multiplying by an irrational scalar.

## Solution

(a) Subspace. If $a_0 = 0$ and $b_0 = 0$, then $(a_0 + b_0) = 0$ and $ka_0 = 0$.

(b) Subspace. The condition is $p(1) = 0$, and $(p + q)(1) = p(1) + q(1) = 0$ while $(kp)(1) = kp(1) = 0$.

(c) Not a subspace. The coefficients are rational numbers, but scalar multiplication by an irrational number such as $\sqrt{2}$ produces a polynomial with irrational coefficients. Axiom 6 fails.

(d) Subspace. It is $P_1$ inside $P_3$: sums and scalar multiples of polynomials of degree at most one have degree at most one.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 3. (a), (b), (d)
