---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 190)"
rubric_files: []
has_diagram: false
---

## Problem

Verify Axioms 1, 2, 3, 7, 8, 9, and 10 for the vector space given in Example 6.

## Hint

Example 6 is $F(-\infty, \infty)$ with pointwise addition and scalar multiplication. Each axiom reduces to the same property of real numbers.

## Solution

Example 6 is $F(-\infty, \infty)$, the space of real-valued functions with $(f + g)(x) = f(x) + g(x)$ and $(kf)(x) = kf(x)$.

- Axiom 1: if $f$ and $g$ are defined at every $x$, so is $f + g$.
- Axiom 2: $(f + g)(x) = f(x) + g(x) = g(x) + f(x) = (g + f)(x)$.
- Axiom 3: $\big((f + g) + h\big)(x) = \big(f(x) + g(x)\big) + h(x) = f(x) + \big(g(x) + h(x)\big) = \big(f + (g + h)\big)(x)$.
- Axiom 7: $\big(k(f + g)\big)(x) = k\big(f(x) + g(x)\big) = kf(x) + kg(x) = (kf + kg)(x)$.
- Axiom 8: $\big((k + m)f\big)(x) = (k + m)f(x) = kf(x) + mf(x) = (kf + mf)(x)$.
- Axiom 9: $\big(k(mf)\big)(x) = k\big(mf(x)\big) = (km)f(x) = \big((km)f\big)(x)$.
- Axiom 10: $(1f)(x) = 1 \cdot f(x) = f(x)$, so $1f = f$.
