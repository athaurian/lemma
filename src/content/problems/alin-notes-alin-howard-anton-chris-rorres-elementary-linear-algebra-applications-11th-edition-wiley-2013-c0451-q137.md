---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 36
question_label: "36"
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

Prove: If there exists an onto linear transformation $T : V \to W$ then $\dim(V) \ge \dim(W)$.

## Hint

If $T$ is onto then $R(T) = W$, so $\operatorname{rank}(T) = \dim(W)$. Use the dimension theorem.

## Solution

Assume $T : V \to W$ is linear and onto, so $R(T) = W$ and $\operatorname{rank}(T) = \dim(W)$. By the dimension theorem for linear transformations,
$$\operatorname{rank}(T) + \operatorname{nullity}(T) = \dim(V).$$
Since $\operatorname{nullity}(T) \ge 0$, it follows that $\dim(W) = \operatorname{rank}(T) \le \dim(V)$.
