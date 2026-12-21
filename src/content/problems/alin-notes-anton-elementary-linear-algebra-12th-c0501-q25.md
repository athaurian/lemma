---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-28, prove that the stated property is a similarity invariant.

Trace

## Hint

Use the identity $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ for square matrices.

## Solution

Suppose $B = P^{-1}AP$. Then, using $\operatorname{tr}(XY) = \operatorname{tr}(YX)$,

$$\operatorname{tr}(B) = \operatorname{tr}(P^{-1}(AP)) = \operatorname{tr}((AP)P^{-1}) = \operatorname{tr}(A(PP^{-1})) = \operatorname{tr}(A).$$

Hence similar matrices have the same trace.
