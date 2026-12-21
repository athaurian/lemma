---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 5
question_label: "Contoh himpunan perentang (1)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RVU Basis dan Dimensi deck. The slide poses the question without writing the answer, which is supplied here from the definition of a subspace."
  - "Academic year and term are not printed on the slides."
---

## Problem

$$S = \{(0, 0, 2), (0, 1, 0)\}$$

Apakah $\operatorname{Span}(S)$ subruang $R^3$?

## Hint

First describe $\operatorname{Span}(S)$ explicitly, then check the three subspace conditions: it contains $\mathbf{0}$, and it is closed under addition and under scalar multiplication.

## Solution

A linear combination of the two vectors has the form
$$a(0, 0, 2) + b(0, 1, 0) = (0, b, 2a),$$
so, writing $y = b$ and $z = 2a$,
$$\operatorname{Span}(S) = \{(0, y, z) \mid y, z \in R\},$$
which is the $yz$-plane of $R^3$.

It is a subspace:
- $\mathbf{0} = (0, 0, 0)$ belongs to it (take $y = z = 0$).
- If $(0, y_1, z_1)$ and $(0, y_2, z_2)$ are in it, their sum $(0, y_1 + y_2, z_1 + z_2)$ is in it.
- If $c \in R$ and $(0, y, z)$ is in it, then $c(0, y, z) = (0, cy, cz)$ is in it.

So yes, $\operatorname{Span}(S)$ is a subspace of $R^3$. This is a special case of the general fact that the span of any set of vectors is a subspace.
