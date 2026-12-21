---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q127.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

Do there exist scalars $k$ and $l$ such that the vectors
$$p_1 = 2 + kx + 6x^2, \quad p_2 = l + 5x + 3x^2, \quad p_3 = 1 + 2x + 3x^2$$
are mutually orthogonal with respect to the standard inner product on $P_2$?

## Hint

Impose the three pairwise orthogonality conditions with the coefficient inner product. Two of them determine $k$ and $l$, and the third must then be checked.

## Solution

Using coefficient vectors, mutual orthogonality requires
$$\langle p_1, p_3\rangle = 2\cdot 1 + k\cdot 2 + 6\cdot 3 = 20 + 2k = 0,$$
$$\langle p_2, p_3\rangle = l\cdot 1 + 5\cdot 2 + 3\cdot 3 = l + 19 = 0,$$
$$\langle p_1, p_2\rangle = 2l + 5k + 18 = 0.$$
The first two equations force $k = -10$ and $l = -19$. Substituting into the third gives
$$2(-19) + 5(-10) + 18 = -38 - 50 + 18 = -70 \neq 0.$$
The three conditions are inconsistent, so no such scalars $k$ and $l$ exist.
