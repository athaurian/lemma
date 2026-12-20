---
id: 'alin-quiz-03-undated-q19'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 19
question_label: '19'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: 'True'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 10)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
  - 'The second clause is read relative to an ambient space; see the solution for the literal caveat.'
---

## Problem

Setiap subruang vektor adalah ruang vektor, namun tidak setiap ruang vektor merupakan subruang.

## Hint

Recall that a subspace is defined relative to an ambient vector space, while a vector space can stand alone.

## Solution

A subspace of $V$ is by definition a subset of $V$ that is itself a vector space, so the first clause is true. The second clause is meant in the relative sense: a vector space such as $R^2$ is not a subspace of $R^3$ (its elements are pairs, not triples), so being a vector space does not automatically make it a subspace of a given space. Under that standard reading the statement is true. (Literally, every vector space is a subspace of itself, which is why the statement is usually read relative to a fixed ambient space.)
