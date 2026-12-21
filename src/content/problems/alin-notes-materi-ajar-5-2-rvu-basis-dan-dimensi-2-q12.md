---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 12
question_label: "Contoh 19 no. 1"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example (Contoh 19 no. 1) from the RVU Basis dan Dimensi deck, answered on p. 36. The basis is not unique. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 19 no. 1:

Tentukan basis di $R^3$, jika diberikan $v_1 = (0, 0, 1)$ dan $v_2 = (2, 0, 1)$.

## Hint

Describe the plane spanned by $v_1$ and $v_2$, then add a vector of $R^3$ lying outside that plane. Two vectors span at most a plane, so one vector outside it completes a basis.

## Solution

First determine the span:
$$a(0, 0, 1) + b(2, 0, 1) = (2b, 0, a + b),$$
so
$$\operatorname{Span}(\{v_1, v_2\}) = \{(x, 0, z) \mid x, z \in R\},$$
which is the $xz$-plane, the set of vectors whose second coordinate is $0$.

Any vector with nonzero second coordinate lies outside this plane. Take, as on the slide, $v_3 = (1, 1, 1)$. Since $v_3 \notin \operatorname{Span}(\{v_1, v_2\})$, the three vectors are linearly independent, and three independent vectors in $R^3$ form a basis. Hence
$$\{v_1, v_2, v_3\} = \{(0, 0, 1), (2, 0, 1), (1, 1, 1)\}$$
is a basis of $R^3$.

Independence check with the determinant:
$$\det\begin{bmatrix} 0 & 2 & 1 \\ 0 & 0 & 1 \\ 1 & 1 & 1 \end{bmatrix} = 2 \ne 0.$$

The basis is not unique: any vector outside the $xz$-plane, for example $(0, 1, 0)$, would work equally well.
