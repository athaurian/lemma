---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 38
question_label: "4"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 200)"
rubric_files: []
has_diagram: false
---

## Problem

Which of the following are subspaces of $F(-\infty, \infty)$?

(a) All functions $f$ in $F(-\infty, \infty)$ for which $f(0) = 0$.

(b) All functions $f$ in $F(-\infty, \infty)$ for which $f(0) = 1$.

(c) All functions $f$ in $F(-\infty, \infty)$ for which $f(-x) = f(x)$.

(d) All polynomials of degree 2.

## Hint

Check the zero vector and closure. For (d) remember that "degree 2" means exactly 2.

## Solution

(a) Subspace. If $f(0) = g(0) = 0$, then $(f + g)(0) = 0$ and $(kf)(0) = 0$. The zero function belongs.

(b) Not a subspace. The zero function does not satisfy $f(0) = 1$, and $(f + g)(0) = 2$ for two members.

(c) Subspace. If $f(-x) = f(x)$ and $g(-x) = g(x)$, then $(f + g)(-x) = (f + g)(x)$ and $(kf)(-x) = (kf)(x)$.

(d) Not a subspace. The zero polynomial has no degree, and even the sum of two degree-2 polynomials can have lower degree, for example $x^2 + (-x^2) = 0$.
