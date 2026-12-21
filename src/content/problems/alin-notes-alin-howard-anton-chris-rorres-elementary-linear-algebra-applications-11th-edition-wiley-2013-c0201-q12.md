---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-11e-es41"
question_number: 12
question_label: "12"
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

The set of polynomials of the form $a_0 + a_1x$ with the operations
$$(a_0 + a_1x) + (b_0 + b_1x) = (a_0 + b_0) + (a_1 + b_1)x$$
and
$$k(a_0 + a_1x) = (ka_0) + (ka_1)x.$$

## Hint

These are exactly the standard operations on the vector space $P_1$ of polynomials of degree at most $1$.

## Solution

The given rules are precisely the usual addition and scalar multiplication on $P_1$, the polynomials of degree at most one, which is the vector space $P_1$ from the text. Concretely, the zero vector is $0 + 0x$, the negative of $a_0 + a_1x$ is $(-a_0) + (-a_1)x$, and each axiom follows from the corresponding property of real numbers, for example
$$k\big((a_0 + a_1x) + (b_0 + b_1x)\big) = k\big((a_0 + b_0) + (a_1 + b_1)x\big) = \big(k(a_0 + b_0)\big) + \big(k(a_1 + b_1)\big)x,$$
which equals $k(a_0 + a_1x) + k(b_0 + b_1x)$. Hence the set with these operations is a vector space.
