---
id: "alin-quiz-npc-kuis-rhkd-q01"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 1
question_label: "1"
points: 5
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
verification_script: "pipeline/verify/alin-quiz-npc-kuis-rhkd-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Jika $\langle \mathbf{a}, \mathbf{b} \rangle = 0$, maka $\mathbf{a} = \mathbf{0}$ atau $\mathbf{b} = \mathbf{0}$.

## Hint

A zero inner product does not force either vector to be zero. Look for two nonzero perpendicular vectors.

## Solution

The statement is **False**. In $R^2$ with the dot product take $\mathbf{a} = (1,0)$ and $\mathbf{b} = (0,1)$. Then

$$\langle \mathbf{a}, \mathbf{b} \rangle = 1 \cdot 0 + 0 \cdot 1 = 0,$$

yet neither $\mathbf{a}$ nor $\mathbf{b}$ is the zero vector. The true implication is the other one, $\langle \mathbf{a}, \mathbf{a} \rangle = 0 \implies \mathbf{a} = \mathbf{0}$ by positive definiteness. For two different vectors, a zero inner product only means that they are orthogonal.
