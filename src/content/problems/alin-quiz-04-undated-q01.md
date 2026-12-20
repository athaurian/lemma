---
id: "alin-quiz-04-undated-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 1
question_label: "1"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Berdasarkan aksioma positif, hasil kali dalam dua vektor di $V$ selalu merupakan bilangan positif atau nol.

## Hint

Read the positivity axiom carefully: it constrains $\langle \mathbf{a}, \mathbf{a} \rangle$, where both slots hold the same vector.

## Solution

The positivity axiom says that $\langle \mathbf{a}, \mathbf{a} \rangle \ge 0$ for every $\mathbf{a} \in V$, with equality only for $\mathbf{a} = \mathbf{0}$. It says nothing about $\langle \mathbf{a}, \mathbf{b} \rangle$ for two different vectors, and that number can be negative: in $R^2$ with the dot product, $\mathbf{a} = (1,0)$ and $\mathbf{b} = (-1,0)$ give $\langle \mathbf{a}, \mathbf{b} \rangle = -1$. The statement confuses the positivity axiom with a claim about a general pair, so it is **False**.
