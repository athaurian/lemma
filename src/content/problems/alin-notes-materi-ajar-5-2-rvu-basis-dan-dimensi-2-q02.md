---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 2
question_label: "Latihan 3 no. 1"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise (Latihan 3) from the RVU Basis dan Dimensi deck, with the printed answer BENAR. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Latihan 3: Kombinasi linear

Apakah $\mathbf{u} = (1, 2)$ merupakan kombinasi linier $\mathbf{v} = (2, 3)$ dan $\mathbf{w} = (1, 1)$?

## Hint

Solve $\mathbf{u} = k_1\mathbf{v} + k_2\mathbf{w}$ as a linear system in the two unknowns $k_1$ and $k_2$.

## Solution

Write $\mathbf{u} = k_1\mathbf{v} + k_2\mathbf{w}$, that is,
$$(1, 2) = k_1(2, 3) + k_2(1, 1).$$

Comparing coordinates gives the system
$$2k_1 + k_2 = 1, \qquad 3k_1 + k_2 = 2.$$

Subtracting the first equation from the second gives $k_1 = 1$. Substituting back, $2(1) + k_2 = 1$, so $k_2 = -1$. Therefore
$$\mathbf{u} = 1\cdot\mathbf{v} + (-1)\cdot\mathbf{w},$$
and the answer is yes, as printed on the slide ("BENAR").
