---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

Use the given information to determine whether the linear operator is one-to-one, onto, both, or neither.

(a) $T : V \to V$, $\operatorname{nullity}(T) = 0$

(b) $T : V \to V$, $\operatorname{rank}(T) < \dim(V)$

(c) $T : V \to V$, $R(T) = V$

## Hint

For a linear operator on a finite-dimensional space, $T$ is one-to-one if and only if it is onto. Use $\operatorname{rank}(T) + \operatorname{nullity}(T) = \dim(V)$ and the fact that $T$ is onto exactly when $\operatorname{rank}(T) = \dim(V)$.

## Solution

(a) Both. $\operatorname{nullity}(T) = 0$ makes $T$ one-to-one, and for a linear operator on a finite-dimensional space one-to-one is equivalent to onto.

(b) Neither. $\operatorname{rank}(T) < \dim(V)$ means $T$ is not onto, and the dimension theorem gives $\operatorname{nullity}(T) > 0$, so $T$ is not one-to-one either.

(c) Both. $R(T) = V$ means $T$ is onto, which for a linear operator on a finite-dimensional space is equivalent to being one-to-one.
