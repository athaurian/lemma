---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 6
question_label: "Contoh himpunan perentang (2)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example from the RVU Basis dan Dimensi deck, answered on the slide with Span(S) = R^3. No rubric or answer key exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

$$S = \{(0, 0, 2), (0, 1, 0), (4, 0, 0)\}$$

Adakah vektor di $R^3$ yang tidak dalam $\operatorname{Span}(S)$?

## Hint

Can you write an arbitrary vector $(a, b, c)$ as a combination of the three vectors of $S$? Try to solve for the coefficients.

## Solution

We look for scalars $k_1, k_2, k_3$ with
$$k_1(0, 0, 2) + k_2(0, 1, 0) + k_3(4, 0, 0) = (a, b, c).$$
Comparing coordinates gives $4k_3 = a$, $k_2 = b$ and $2k_1 = c$, so
$$k_1 = \tfrac{c}{2}, \qquad k_2 = b, \qquad k_3 = \tfrac{a}{4}.$$

Since this is possible for every $(a, b, c)$, every vector of $R^3$ lies in $\operatorname{Span}(S)$, that is,
$$\operatorname{Span}(S) = R^3 = \{(a, b, c) \mid a, b, c \in R\}.$$

So no vector of $R^3$ lies outside $\operatorname{Span}(S)$. Equivalently, the three vectors are linearly independent (their determinant is $-8 \ne 0$), and three independent vectors in $R^3$ form a basis.
