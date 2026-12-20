---
id: "alin-quiz-npc-pr-3-091017-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 7
question_label: "A.7"
points: 5
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

7. [5] $\cos(2x)$ dan $1$ merupakan anggota dari $\operatorname{Span}\{\sin^{2} x, \cos^{2} x\}$.

## Hint

Recall the double-angle identity and the Pythagorean identity, then write each one as a linear combination.

## Solution

**BENAR.** Span is the set of all linear combinations of the given vectors, so it is enough to express both functions that way:

$$\cos(2x) = \cos^{2} x - \sin^{2} x = (1)\cos^{2} x + (-1)\sin^{2} x,$$

$$1 = \sin^{2} x + \cos^{2} x = (1)\cos^{2} x + (1)\sin^{2} x.$$

Both are linear combinations of $\sin^2 x$ and $\cos^2 x$, which means both lie in their span.
