---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q27"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 27
question_label: "27"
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

Nullity

## Hint

Show that $x \mapsto Px$ gives a one-to-one correspondence between the null spaces of $B = P^{-1}AP$ and $A$.

## Solution

Suppose $B = P^{-1}AP$ with $P$ invertible. Then

$$Bx = 0 \iff P^{-1}APx = 0 \iff APx = 0 \iff Px \in \operatorname{null}(A).$$

The map $x \mapsto Px$ is an isomorphism, so it carries $\operatorname{null}(B)$ onto $\operatorname{null}(A)$ bijectively. Hence the two null spaces have equal dimension, that is, $\operatorname{nullity}(B) = \operatorname{nullity}(A)$.
