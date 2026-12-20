---
id: "alin-quiz-04-undated-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 8
question_label: "8"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
  - "The statement is read in the course's usual loose sense: an inner product is a real-valued function of vectors in V (its domain is the pairs V x V), not a function with domain V."

---

## Problem

Hasil kali dalam pada ruang vektor $V$ adalah fungsi bernilai real di $V$.

## Hint

Ask what the inner product eats and what it returns: a pair of vectors goes in, a scalar comes out. Over a real vector space that scalar is always real.

## Solution

An inner product on a real vector space is a function

$$\langle \cdot, \cdot \rangle : V \times V \to R,$$

so to each ordered pair of vectors it assigns a real number. Real-valuedness is part of the definition: $\langle \mathbf{u}, \mathbf{v} \rangle \in R$ for all $\mathbf{u}, \mathbf{v} \in V$, which is what distinguishes a real inner product from a complex one. The phrase "di $V$" is shorthand for "defined on vectors of $V$". The statement is **True**.
