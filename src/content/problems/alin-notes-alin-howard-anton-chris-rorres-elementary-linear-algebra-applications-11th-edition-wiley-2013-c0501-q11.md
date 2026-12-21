---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es85"
question_number: 27
question_label: "27"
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

Nullity

## Hint

The rank-nullity theorem and the rank invariance give it.

## Solution

Similar matrices are $n \times n$ for the same $n$ and have the same rank by the previous exercise. The rank-nullity theorem gives
$$\operatorname{nullity}(B) = n - \operatorname{rank}(B) = n - \operatorname{rank}(A) = \operatorname{nullity}(A),$$
so nullity is a similarity invariant.

Directly: $B = P^{-1}AP$ and $P$ invertible means $\mathbf{x} \mapsto P\mathbf{x}$ bijects $\ker(B)$ onto $\ker(A)$, since $B\mathbf{x} = \mathbf{0}$ iff $AP\mathbf{x} = \mathbf{0}$. Hence $\dim \ker(B) = \dim \ker(A)$.
