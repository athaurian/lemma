---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 501 / book p. 487)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, prove that the stated property is a similarity invariant.

Trace

## Hint

Use $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ for matrices of compatible sizes.

## Solution

If $B = P^{-1}AP$, then
$$\operatorname{tr}(B) = \operatorname{tr}(P^{-1}AP) = \operatorname{tr}\big((P^{-1}A)P\big) = \operatorname{tr}\big(P(P^{-1}A)\big) = \operatorname{tr}(P^{-1}PA) = \operatorname{tr}(A).$$
The identity $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ is valid whenever both products are defined, since both sums equal $\sum_{i,j} x_{ij}y_{ji}$. Thus similar matrices have equal traces, so trace is a similarity invariant.
