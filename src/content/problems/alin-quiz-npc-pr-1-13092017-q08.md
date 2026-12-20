---
id: "alin-quiz-npc-pr-1-13092017-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 8
question_label: "B.3"
points: 3
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. [3] SPL homogen pasti konsisten, kecuali hasil reduksi dari matriks augmented menghasilkan matriks identitas.

## Hint

What vector always solves a homogeneous system, and does row reduction to the identity remove it?

## Solution

A homogeneous system $A\mathbf{x} = 0$ is always consistent because $\mathbf{x} = 0$ is a solution. If the augmented matrix reduces to the identity (equivalently, $A$ is invertible), the only solution is the trivial one, but the system is still consistent. The claimed exception does not exist, so the statement is **Salah** (false).