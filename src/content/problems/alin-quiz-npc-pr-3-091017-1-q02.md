---
id: "alin-quiz-npc-pr-3-091017-1-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 2
question_label: "A.2"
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
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

2. [5] $A$ dan $B$ merupakan subruang dari ruang vektor $W$ dan $A \cap B \neq \emptyset$.

## Hint

Every subspace contains the zero vector of the ambient space.

## Solution

**BENAR.** Since $A$ and $B$ are subspaces of $W$, both contain the zero vector: $0 \in A$ and $0 \in B$. Hence $0 \in A \cap B$, so $A \cap B \neq \emptyset$.

In fact $A \cap B$ is itself a subspace of $W$: if $x, y \in A \cap B$ and $k$ is a scalar, then $x + y$ and $kx$ belong to $A$ (closure in $A$) and to $B$ (closure in $B$), which means they belong to $A \cap B$. The nonemptiness asserted in the statement is true.
