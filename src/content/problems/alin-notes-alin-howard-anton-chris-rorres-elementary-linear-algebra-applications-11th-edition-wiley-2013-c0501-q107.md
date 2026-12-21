---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $A$ is an $m \times n$ matrix, then $A^TA$ and $AA^T$ have the same rank.

## Hint

Apply part (d) of Theorem 9.4.1 to $A$ and to $A^T$.

## Solution

By part (d) of Theorem 9.4.1 applied to $A$,
$$\operatorname{rank}(A^TA) = \operatorname{rank}(A).$$
Applying the same part to $A^T$ (which is $n \times m$) gives
$$\operatorname{rank}((A^T)^T A^T) = \operatorname{rank}(A^T),$$
that is, $\operatorname{rank}(AA^T) = \operatorname{rank}(A^T)$. Since $\operatorname{rank}(A^T) = \operatorname{rank}(A)$,
$$\operatorname{rank}(A^TA) = \operatorname{rank}(A) = \operatorname{rank}(AA^T).$$
