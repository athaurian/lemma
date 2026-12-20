---
id: "alin-quiz-04-undated-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 31
question_label: "31"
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
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-04-undated-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Sudut antara vektor $\mathbf{u} = (1, 1, 1)$ dan $\mathbf{v} = (-1, 0, 1)$ pada ruang hasil kali dalam $R^3$ adalah $\cos^{-1}(0) = \pi/2$.

## Hint

Compute $\langle \mathbf{u}, \mathbf{v} \rangle$ and recall $\cos \theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$.

## Solution

$$\langle \mathbf{u}, \mathbf{v} \rangle = 1 \cdot (-1) + 1 \cdot 0 + 1 \cdot 1 = 0.$$

Hence $\cos \theta = 0$ and $\theta = \cos^{-1}(0) = \frac{\pi}{2}$. The statement is **True**.
