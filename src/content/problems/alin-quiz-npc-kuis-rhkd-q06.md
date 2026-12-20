---
id: "alin-quiz-npc-kuis-rhkd-q06"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 6
question_label: "6"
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
correct_choice: "True"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-kuis-rhkd-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
---

## Problem

Berikut ini contoh fungsi hasil kali dalam di $P^{2}$: $\langle \mathbf{p}, \mathbf{q} \rangle = 2p_0q_0 + 2p_1q_1 + 3p_2q_2$.

## Hint

Write $p = p_0 + p_1x + p_2x^2$ and $q = q_0 + q_1x + q_2x^2$. The formula is a weighted dot product of coefficient vectors. Which axiom needs the weights to be positive?

## Solution

The statement is **True**. Identify $p$ with its coefficient vector $(p_0,p_1,p_2)$ and $q$ with $(q_0,q_1,q_2)$. Then

$$\langle \mathbf{p}, \mathbf{q} \rangle = (p_0,p_1,p_2)\, D\, (q_0,q_1,q_2)^{T}, \qquad D = \operatorname{diag}(2,2,3).$$

Because $D$ is symmetric the form is symmetric, and it is bilinear because the dot product is. Finally

$$\langle \mathbf{p}, \mathbf{p} \rangle = 2p_0^2 + 2p_1^2 + 3p_2^2 \ge 0,$$

with equality only when $p_0 = p_1 = p_2 = 0$, that is $p = 0$. So the form is positive definite and it is an inner product on $P^2$.
