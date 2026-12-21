---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q62.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 367 / book p. 353)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–12, find the standard inner product on $P_2$ of the given polynomials.

$$\mathbf{p} = -5 + 2x + x^2, \qquad \mathbf{q} = 3 + 2x - 4x^2$$

## Hint

For the standard inner product on $P_2$, multiply corresponding coefficients: $\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + a_1b_1 + a_2b_2$.

## Solution

With $\mathbf{p} = a_0 + a_1x + a_2x^2$ and $\mathbf{q} = b_0 + b_1x + b_2x^2$, the standard inner product is the dot product of the coefficient vectors:

$$\langle \mathbf{p}, \mathbf{q} \rangle = a_0b_0 + a_1b_1 + a_2b_2.$$

Here $a_0 = -5$, $a_1 = 2$, $a_2 = 1$ and $b_0 = 3$, $b_1 = 2$, $b_2 = -4$, so

$$\langle \mathbf{p}, \mathbf{q} \rangle = (-5)(3) + (2)(2) + (1)(-4) = -15 + 4 - 4 = -15.$$
