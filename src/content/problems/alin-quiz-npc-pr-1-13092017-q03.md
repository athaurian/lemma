---
id: "alin-quiz-npc-pr-1-13092017-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 3
question_label: "A.3"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '45x15'
  - key: 'b'
    text: '15x20'
  - key: 'c'
    text: '20x45'
  - key: 'd'
    text: '15x45'
correct_choice: 'd'
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

3. [3] Matriks A berukuran 45 baris dan 20 kolom dan B berukuran 20 baris dan 15 kolom. Maka ukuran $(AB)^T$ berukuran:

a. 45x15

b. 15x20

c. 20x45

d. 15x45

## Hint

For a product $AB$ the inner dimensions must agree, and transposing swaps the shape.

## Solution

$A$ is $45 \times 20$ and $B$ is $20 \times 15$. The inner dimensions agree ($20 = 20$), so $AB$ is $45 \times 15$. Transposing swaps rows and columns: $(AB)^T$ is $15 \times 45$, option d.