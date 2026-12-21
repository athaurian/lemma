---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 480 / book p. 466)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $V$ and $W$ are finite-dimensional vector spaces such that $\dim(W) < \dim(V)$, then there is no one-to-one linear transformation $T : V \to W$.

## Hint

A one-to-one transformation has nullity $0$, so its rank equals $\dim(V)$. But the rank can never exceed the dimension of the codomain.

## Solution

Suppose, for contradiction, that $T : V \to W$ is one-to-one. Then $\ker(T) = \{0\}$ and $\operatorname{nullity}(T) = 0$, so by the dimension theorem
$$\operatorname{rank}(T) = \dim(V) - \operatorname{nullity}(T) = \dim(V).$$
But $R(T)$ is a subspace of $W$, so $\operatorname{rank}(T) = \dim(R(T)) \le \dim(W)$, giving $\dim(V) \le \dim(W)$, which contradicts $\dim(W) < \dim(V)$. Hence no such one-to-one $T$ exists.
