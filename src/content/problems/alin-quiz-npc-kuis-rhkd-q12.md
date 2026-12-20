---
id: "alin-quiz-npc-kuis-rhkd-q12"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 12
question_label: "12"
points: 5
language: "id"
topics:
  - "inner-product-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-kuis-rhkd-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
  - "The source prints 'ada sumbu-y', presumably 'pada sumbu-y'."
  - "Question 11 is not present in the scanned PDF."
---

## Problem

$W$ adalah subruang $R^{2}$ terdiri atas vektor-vektor pada sumbu-$x$, maka $W^{\perp}$ terdiri atas vektor-vektor ada sumbu-$y$.

## Hint

$W = \{(t,0) : t \in R\}$. Find every $(a,b)$ with $(a,b) \cdot (t,0) = 0$ for all $t$.

## Solution

The statement is **True**. The subspace $W$ is the $x$-axis, $W = \{(t,0) : t \in R\}$. A vector $(a,b)$ lies in $W^{\perp}$ exactly when

$$\langle (a,b), (t,0) \rangle = at = 0 \quad \text{for every } t \in R,$$

which forces $a = 0$. Hence $W^{\perp} = \{(0,b) : b \in R\}$, which is the $y$-axis. The source prints "ada sumbu-y", presumably a typo for "pada sumbu-y".
