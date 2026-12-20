---
id: 'alin-quiz-03-undated-q41'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 41
question_label: '41'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 1
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'True'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 21)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Untuk membuktikan suatu himpunan $S$ merupakan subruang dari $V$ atau bukan, cukup menunjukkan bahwa $S$ subset tidak kosong dari $V$ serta aksioma tertutup terhadap jumlahan dan tertutup terhadap perkalian dengan skalar terpenuhi.

## Hint

Recall the subspace test and why the remaining vector-space axioms are inherited.

## Solution

True. If $\emptyset \neq S \subseteq V$ and $S$ is closed under addition and scalar multiplication, then $S$ contains $0$ (take $s \in S$ and $0 \cdot s$), and all other vector-space axioms (associativity, commutativity, distributivity, etc.) hold in $S$ because they hold in $V$ and the operations are the same. Hence $S$ is a subspace.
