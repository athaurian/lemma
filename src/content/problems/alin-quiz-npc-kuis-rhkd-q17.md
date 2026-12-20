---
id: "alin-quiz-npc-kuis-rhkd-q17"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 17
question_label: "17"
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
verification_script: "pipeline/verify/alin-quiz-npc-kuis-rhkd-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
  - "Questions 15 and 16 are not present in the scanned PDF."
---

## Problem

Untuk setiap vektor $\mathbf{a}$ dan $\mathbf{b}$ pada ruang hasil kali dalam $V$ berlaku $\langle \mathbf{a}, \mathbf{b} \rangle \ge 0$.

## Hint

What is the dot product of two opposite nonzero vectors in $R^2$?

## Solution

The statement is **False**. An inner product can be negative: in $R^2$ with the dot product take $\mathbf{a} = (1,0)$ and $\mathbf{b} = (-1,0)$. Then

$$\langle \mathbf{a}, \mathbf{b} \rangle = 1 \cdot (-1) + 0 \cdot 0 = -1 < 0.$$

What is always nonnegative is $\langle \mathbf{a}, \mathbf{a} \rangle = \|\mathbf{a}\|^2$, not the inner product of two arbitrary vectors.
