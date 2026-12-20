---
id: "alin-quiz-npc-pr-1-13092017-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 19
question_label: "C.4"
points: 5
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

4. [5] Buktikan bahwa suatu matriks persegi yang nonsingular mempunyai matriks invers yang tunggal.

## Hint

Assume two inverses exist and compare them using the identity $B = BI = B(AC)$.

## Solution

Let $A$ be a nonsingular square matrix and suppose that $B$ and $C$ are both inverses of $A$, that is, $AB = BA = I$ and $AC = CA = I$.

Then

$$B = BI = B(AC) = (BA)C = IC = C.$$

So any two inverses of $A$ are equal, which means the inverse of a nonsingular matrix is unique.