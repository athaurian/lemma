---
id: "alin-quiz-04-undated-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 15
question_label: "15"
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
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Diberikan sembarang matriks $A$ persegi berordo $n \times n$. Didefinisikan fungsi $\langle \mathbf{a}, \mathbf{b} \rangle = A\mathbf{a} \cdot A\mathbf{b}$ untuk setiap $\mathbf{a}, \mathbf{b}$ di $R^n$. Fungsi tersebut adalah hasil kali dalam di $R^n$.

## Hint

Positive definiteness needs $A\mathbf{a} = \mathbf{0}$ to force $\mathbf{a} = \mathbf{0}$. What if $A$ is singular?

## Solution

For any $A$, $\langle \mathbf{a}, \mathbf{b} \rangle = (A\mathbf{a})^T(A\mathbf{b}) = \mathbf{a}^T(A^TA)\mathbf{b}$ is symmetric and bilinear. For positive definiteness:

$$\langle \mathbf{a}, \mathbf{a} \rangle = \|A\mathbf{a}\|^2 = 0 \iff A\mathbf{a} = \mathbf{0}.$$

If $A$ is singular, there is $\mathbf{a} \neq \mathbf{0}$ with $A\mathbf{a} = \mathbf{0}$, so $\langle \mathbf{a}, \mathbf{a} \rangle = 0$ although $\mathbf{a} \neq \mathbf{0}$: the axiom fails. For example $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $\mathbf{a} = (0,1)$ give $\langle \mathbf{a}, \mathbf{a} \rangle = 0$.

The function is an inner product only when $A$ is invertible, so for "sembarang" $A$ the statement is **False**.
