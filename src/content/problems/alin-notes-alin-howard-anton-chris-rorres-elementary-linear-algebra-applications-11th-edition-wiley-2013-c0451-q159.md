---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q159"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex83"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 485 / book p. 471)"
rubric_files: []
has_diagram: false
---

## Problem

20. Show that if $M_{22}$ and $P_3$ have the standard inner products given in Examples 6 and 7 of Section 6.1, then the mapping
$$\begin{bmatrix} a_0 & a_1 \\ a_2 & a_3 \end{bmatrix} \to a_0 + a_1x + a_2x^2 + a_3x^3$$
is an inner product space isomorphism between those spaces.

## Hint

An inner product space isomorphism is a linear isomorphism that preserves inner products. Both standard inner products are the sum of products of corresponding coefficients.

## Solution

The map $T\begin{bmatrix} a_0 & a_1 \\ a_2 & a_3 \end{bmatrix} = a_0 + a_1x + a_2x^2 + a_3x^3$ is clearly linear and bijective, since it identifies the four entries with the four coefficients.

It remains to check that it preserves inner products. The standard inner product on $M_{22}$ is
$$\left\langle \begin{bmatrix} a_0 & a_1 \\ a_2 & a_3 \end{bmatrix}, \begin{bmatrix} b_0 & b_1 \\ b_2 & b_3 \end{bmatrix} \right\rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3,$$
and the standard inner product on $P_3$ is
$$\langle a_0 + a_1x + a_2x^2 + a_3x^3,\ b_0 + b_1x + b_2x^2 + b_3x^3 \rangle = a_0b_0 + a_1b_1 + a_2b_2 + a_3b_3.$$
The two expressions are equal, so
$$\langle A, B \rangle = \langle T(A), T(B) \rangle$$
for all $A, B \in M_{22}$. Hence $T$ preserves inner products, and it is an inner product space isomorphism.

In particular it also preserves norms, angles and distances, since those are all defined from the inner product.
