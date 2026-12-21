---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 151
question_label: "8.2 Exercise 47"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Let $V$ and $W$ be finite-dimensional vector spaces and let $T : V \to W$ be a linear transformation. Prove:

a. If $\dim(V) > \dim(W)$, then $T$ cannot be one-to-one.

b. If $\dim(V) < \dim(W)$, then $T$ cannot be onto.

## Hint

Use the dimension theorem, $\dim(V) = \operatorname{rank}(T) + \operatorname{nullity}(T)$, and $\operatorname{rank}(T) \le \dim(W)$.

## Solution

**a.** If $T$ were one-to-one then $\operatorname{nullity}(T) = 0$, so $\dim(V) = \operatorname{rank}(T) \le \dim(W)$, contradicting $\dim(V) > \dim(W)$.

**b.** If $T$ were onto then $\operatorname{rank}(T) = \dim(W)$, so $\dim(W) = \operatorname{rank}(T) \le \dim(V)$ (by the dimension theorem $\operatorname{rank}(T) \le \dim(V)$), contradicting $\dim(V) < \dim(W)$.
