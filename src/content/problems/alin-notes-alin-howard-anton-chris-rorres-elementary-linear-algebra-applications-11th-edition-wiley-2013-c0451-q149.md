---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q149"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q149.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

10. (a) Find an isomorphism between the vector space of all polynomials of degree at most $3$ such that $p(0) = 0$ and $\mathbb{R}^3$.

(b) Find an isomorphism between the vector spaces $\operatorname{span}\{1, \sin(x), \cos(x)\}$ and $\mathbb{R}^3$.

## Hint

For (a), $p(0) = 0$ exactly when the constant term is zero, so $p = a_1x + a_2x^2 + a_3x^3$. For (b) use coordinates relative to the spanning set.

## Solution

(a) The condition $p(0) = 0$ means $p(x) = a_1x + a_2x^2 + a_3x^3$. The map
$$p \mapsto (a_1, a_2, a_3)$$
is linear, one-to-one and onto $\mathbb{R}^3$, so it is an isomorphism between the two $3$-dimensional spaces.

(b) The map
$$a \cdot 1 + b\sin(x) + c\cos(x) \mapsto (a, b, c)$$
is linear. It is one-to-one: if $a + b\sin x + c\cos x = 0$ for all $x$, evaluating at $0$ gives $a + c = 0$, at $\pi/2$ gives $a + b = 0$, and at $\pi$ gives $a - c = 0$, hence $a = b = c = 0$. It is onto because every triple $(a,b,c)$ comes from $a + b\sin x + c\cos x$. So it is an isomorphism.
