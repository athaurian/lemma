---
id: "alin-quiz-npc-pr-3-091017-1-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 16
question_label: "C.2"
points: 6
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
correct_choice: "Bukan subruang"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

2. [6] Apakah himpunan semua matriks elementer berordo $3 \times 3$ merupakan subruang dari $M^{3 \times 3}$? Jelaskan alasan Anda.

## Hint

Check the zero matrix first, then closure under addition.

## Solution

**No, it is not a subspace.**

- The zero matrix is not an elementary matrix: an elementary matrix is obtained from the identity by one row operation, so it is invertible. Hence the set does not contain the zero vector of $M^{3\times3}$.
- Equivalently, the set is not closed under scalar multiplication: $E_{11}$ is elementary, but $0 \cdot E_{11} = 0$ is not.
- It is also not closed under addition: $E_{11} + E_{22} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ is not an elementary matrix (it is not invertible).

Since a subspace must contain the zero matrix and be closed under these operations, the elementary matrices do not form a subspace.
