---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q136.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

Let $P_3$ have the standard inner product, and let
$$p = -1 - x + 2x^2 + 4x^3.$$
Determine whether $p$ is orthogonal to the subspace spanned by the polynomials $w_1 = 2 - x^2 + x^3$ and $w_2 = 4x - 2x^2 + 2x^3$.

## Hint

Check whether $p$ is orthogonal to both spanning polynomials using the coefficient inner product.

## Solution

The coefficient vectors are $p = (-1, -1, 2, 4)$, $w_1 = (2, 0, -1, 1)$, and $w_2 = (0, 4, -2, 2)$. Then
$$\langle p, w_1\rangle = (-1)(2) + (-1)(0) + 2(-1) + 4(1) = -2 + 0 - 2 + 4 = 0,$$
$$\langle p, w_2\rangle = (-1)(0) + (-1)(4) + 2(-2) + 4(2) = 0 - 4 - 4 + 8 = 0.$$
Since $p$ is orthogonal to both spanning vectors, it is orthogonal to every vector in their span. Hence $p$ is orthogonal to the subspace.
