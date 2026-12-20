---
id: "alin-quiz-04-undated-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 7
question_label: "7"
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
correct_choice: "False"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-04-undated-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Diberikan $\mathbf{a} = (1, -1, 2)$ dan $B = \{(0,1,0), (\frac{1}{2}\sqrt{2}, 0, \frac{1}{2}\sqrt{2}), (\frac{1}{2}\sqrt{2}, 0, -\frac{1}{2}\sqrt{2})\}$ di Ruang Euclid $R^3$, maka $[\mathbf{a}]_B = (-1, -\frac{1}{2}\sqrt{2}, \frac{3}{2}\sqrt{2})$.

## Hint

Write $\mathbf{a} = c_1\mathbf{b}_1 + c_2\mathbf{b}_2 + c_3\mathbf{b}_3$ and compare coordinates. The second coordinate $c_1$ is immediate from the $y$-component.

## Solution

Let $\mathbf{a} = c_1(0,1,0) + c_2(\frac{\sqrt{2}}{2}, 0, \frac{\sqrt{2}}{2}) + c_3(\frac{\sqrt{2}}{2}, 0, -\frac{\sqrt{2}}{2})$. Comparing coordinates:

- $y$: $c_1 = -1$.
- $x$: $\frac{\sqrt{2}}{2}(c_2 + c_3) = 1$, so $c_2 + c_3 = \sqrt{2}$.
- $z$: $\frac{\sqrt{2}}{2}(c_2 - c_3) = 2$, so $c_2 - c_3 = 2\sqrt{2}$.

Adding and subtracting: $c_2 = \frac{3\sqrt{2}}{2}$ and $c_3 = -\frac{\sqrt{2}}{2}$. Therefore

$$[\mathbf{a}]_B = \left(-1, \frac{3\sqrt{2}}{2}, -\frac{\sqrt{2}}{2}\right),$$

whose second and third entries are swapped compared with the printed vector $(-1, -\frac{\sqrt{2}}{2}, \frac{3\sqrt{2}}{2})$. Indeed the printed coordinates would give $(-1)(0,1,0) - \frac{\sqrt{2}}{2}(\frac{\sqrt{2}}{2},0,\frac{\sqrt{2}}{2}) + \frac{3\sqrt{2}}{2}(\frac{\sqrt{2}}{2},0,-\frac{\sqrt{2}}{2}) = (1,-1,-2) \neq \mathbf{a}$. The statement is **False**.
