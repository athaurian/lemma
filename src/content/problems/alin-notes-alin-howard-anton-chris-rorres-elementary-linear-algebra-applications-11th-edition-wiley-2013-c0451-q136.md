---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

Let $q_0(x)$ be a fixed polynomial of degree $m$, and define a function $T$ with domain $P_n$ by the formula $T(p(x)) = p(q_0(x))$. Prove that $T$ is a linear transformation.

## Hint

Use the definition of $T$ and the way polynomial evaluation respects addition and scalar multiplication of the polynomials being evaluated.

## Solution

For $p, q \in P_n$ and scalars $a, b$, the polynomial $(ap + bq)(x) = ap(x) + bq(x)$ by definition of polynomial addition and scalar multiplication. Evaluating at $q_0(x)$ gives
$$T(ap + bq) = (ap + bq)(q_0(x)) = ap(q_0(x)) + bq(q_0(x)) = aT(p) + bT(q).$$
Hence $T$ is a linear transformation. Its codomain is $P_{nm}$ when $q_0$ has degree $m$, but linearity holds regardless of the degree bound.
