---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 5
question_label: "5"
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

Use the given information to determine whether the linear transformation is one-to-one.

(a) $T : V \to W$, $\operatorname{nullity}(T) = 0$

(b) $T : V \to W$, $\operatorname{rank}(T) = \dim(V)$

(c) $T : V \to W$, $\dim(W) < \dim(V)$

## Hint

Theorem 8.2.1 says $T$ is one-to-one exactly when $\ker(T) = \{0\}$, that is, when $\operatorname{nullity}(T) = 0$. Use the dimension theorem $\operatorname{rank}(T) + \operatorname{nullity}(T) = \dim(V)$.

## Solution

(a) One-to-one. $\operatorname{nullity}(T) = 0$ means $\ker(T) = \{0\}$, which by Theorem 8.2.1 is exactly the condition for $T$ to be one-to-one.

(b) One-to-one. By the dimension theorem, $\operatorname{nullity}(T) = \dim(V) - \operatorname{rank}(T) = 0$, and then Theorem 8.2.1 applies as in (a).

(c) Not one-to-one. Since $\operatorname{rank}(T) \le \dim(W) < \dim(V)$, the dimension theorem gives $\operatorname{nullity}(T) = \dim(V) - \operatorname{rank}(T) > 0$, so $\ker(T) \ne \{0\}$.
