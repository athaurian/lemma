---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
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

Rank

## Hint

Multiplication by an invertible matrix preserves rank.

## Solution

Let $B = P^{-1}AP$ with $P$ invertible. Multiplying by an invertible matrix does not change rank, since it is a composition of an isomorphism with the linear map of the matrix. Concretely, if $B = P^{-1}(AP)$ then $B$ and $AP$ have the same rank, and $AP$ and $A$ have the same rank because $P$ is invertible. Hence
$$\operatorname{rank}(B) = \operatorname{rank}(P^{-1}AP) = \operatorname{rank}(A),$$
so rank is a similarity invariant.
