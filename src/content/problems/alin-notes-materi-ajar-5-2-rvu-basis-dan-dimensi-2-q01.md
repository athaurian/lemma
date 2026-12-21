---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 1
question_label: "Latihan: Kombinasi linear"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise from the RVU Basis dan Dimensi deck, with the handwritten answer 'BUKAN' on the photographed slide. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Apakah $\mathbf{u} = x^2 + 1$ merupakan kombinasi linear dari $\mathbf{v} = 2x^2$ dan $\mathbf{w} = 1 + 3x$?

## Hint

Write $\mathbf{u} = a\mathbf{v} + b\mathbf{w}$ and compare the coefficients of $x^2$, of $x$, and the constant term.

## Solution

Suppose that
$$x^2 + 1 = a(2x^2) + b(1 + 3x) = 2a\,x^2 + 3b\,x + b.$$

Comparing coefficients gives three equations:
- $x^2$: $2a = 1$, so $a = \tfrac{1}{2}$.
- $x$: $3b = 0$, so $b = 0$.
- constant term: $b = 1$.

The last two equations give $0 = 1$, which is impossible. Hence no scalars $a, b$ exist and $\mathbf{u}$ is **not** a linear combination of $\mathbf{v}$ and $\mathbf{w}$. This agrees with the handwritten answer "BUKAN" on the slide.
