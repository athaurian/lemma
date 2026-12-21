---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q129.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 375 / book p. 361)"
rubric_files: []
has_diagram: false
---

## Problem

Let $P_2$ have the evaluation inner product at the points $x_0 = -2$, $x_1 = 0$, $x_2 = 2$. Show that the vectors $p = x$ and $q = x^2$ are orthogonal with respect to this inner product.

## Hint

The evaluation inner product is $\langle p, q\rangle = p(x_0)q(x_0) + p(x_1)q(x_1) + p(x_2)q(x_2)$. Evaluate both polynomials at the three points.

## Solution

$$\langle p, q\rangle = p(-2)q(-2) + p(0)q(0) + p(2)q(2) = (-2)(4) + (0)(0) + (2)(4) = -8 + 0 + 8 = 0.$$
Hence $p = x$ and $q = x^2$ are orthogonal with respect to the evaluation inner product at $-2, 0, 2$.
