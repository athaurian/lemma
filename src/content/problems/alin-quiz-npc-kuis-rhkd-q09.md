---
id: "alin-quiz-npc-kuis-rhkd-q09"
course: "alin"
academic_year: "2019/2020"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis RHKD (Aljabar Linear B)"
paper_slug: "alin-quiz-npc-kuis-rhkd"
question_number: 9
question_label: "9"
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
verification_script: "pipeline/verify/alin-quiz-npc-kuis-rhkd-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis RHKD.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button is the student's own selection, not an official key, so the answer was derived independently."
  - "Academic year and term are read from the Moodle breadcrumb (REG - Genap 2019/2020) visible on the page of Question 19."
  - "The formula uses coordinates a0 and b0 although the vectors are 4-tuples (a1..a4, b1..b4). The counterexample treats the undefined coordinates as zero."
---

## Problem

Berikut ini adalah fungsi hasil kali dalam di $R^{4}$: $\langle \mathbf{a}, \mathbf{b} \rangle = a_0b_3 + 2a_1b_2 + 3a_2b_1 + b_0 + a_4b_4$ untuk setiap $\mathbf{a} = (a_1, a_2, a_3, a_4)$ dan $\mathbf{b} = (b_1, b_2, b_3, b_4)$ vektor-vektor di $R^{4}$.

## Hint

An inner product must be symmetric in its two slots. Try the first two standard basis vectors.

## Solution

The statement is **False**. An inner product must satisfy $\langle \mathbf{a}, \mathbf{b} \rangle = \langle \mathbf{b}, \mathbf{a} \rangle$, but the two mixed terms carry different weights, $2a_1b_2$ against $3a_2b_1$. Taking $\mathbf{a} = (1,0,0,0)$ and $\mathbf{b} = (0,1,0,0)$, and treating the undefined coordinates as $a_0 = b_0 = 0$,

$$\langle \mathbf{a}, \mathbf{b} \rangle = 2 \cdot 1 \cdot 1 = 2, \qquad \langle \mathbf{b}, \mathbf{a} \rangle = 3 \cdot 1 \cdot 1 = 3.$$

So the form is not symmetric and cannot be an inner product. The formula is not even well defined on $R^4$ as printed, because it uses coordinates $a_0$ and $b_0$ that the 4-vectors do not have, and the isolated term $b_0$ is not linear in $\mathbf{a}$.
