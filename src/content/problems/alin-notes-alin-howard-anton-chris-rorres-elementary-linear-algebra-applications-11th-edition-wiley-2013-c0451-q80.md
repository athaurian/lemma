---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q80.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

14. In each part, use the given information to find the rank of the linear transformation $T$.
(a) $T : \mathbb{R}^7 \to M_{32}$ has nullity $2$.
(b) $T : P_3 \to \mathbb{R}$ has nullity $1$.
(c) The null space of $T : P_5 \to P_5$ is $P_5$.
(d) $T : P_n \to M_{mn}$ has nullity $3$.

## Hint

Use $\operatorname{rank}(T) = \dim(\text{domain}) - \operatorname{nullity}(T)$, with $\dim(P_k) = k + 1$.

## Solution

(a) $\dim(\mathbb{R}^7) = 7$, so $\operatorname{rank}(T) = 7 - 2 = 5$.

(b) $\dim(P_3) = 4$, so $\operatorname{rank}(T) = 4 - 1 = 3$.

(c) The null space is $P_5$, so $\operatorname{nullity}(T) = \dim(P_5) = 6$ and $\operatorname{rank}(T) = 6 - 6 = 0$. That is, $T$ is the zero transformation.

(d) $\dim(P_n) = n + 1$, so $\operatorname{rank}(T) = (n + 1) - 3 = n - 2$.
