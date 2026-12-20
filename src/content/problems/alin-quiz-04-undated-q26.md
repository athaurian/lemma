---
id: "alin-quiz-04-undated-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 26
question_label: "26"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

$A$ dan $B$ adalah dua subruang dari $V$ yang saling orthogonal komplemen. Vektor $\mathbf{u}, \mathbf{v}$ berada di $A$ dan $\mathbf{r}, \mathbf{s}$ berada di $B$, maka $\langle \mathbf{u} + \mathbf{v}, \mathbf{r} + \mathbf{s} \rangle = 0$.

## Hint

Expand the inner product bilinearly. Every mixed term pairs a vector of $A$ with a vector of $B$.

## Solution

$$\langle \mathbf{u} + \mathbf{v}, \mathbf{r} + \mathbf{s} \rangle = \langle \mathbf{u}, \mathbf{r} \rangle + \langle \mathbf{u}, \mathbf{s} \rangle + \langle \mathbf{v}, \mathbf{r} \rangle + \langle \mathbf{v}, \mathbf{s} \rangle.$$

Because $A$ and $B$ are orthogonal complements, $A \perp B$: every vector of $A$ is orthogonal to every vector of $B$. All four terms vanish, so the sum is $0$. The statement is **True**.
