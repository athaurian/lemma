---
id: "alin-quiz-04-undated-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\langle k\mathbf{a}, k\mathbf{a} \rangle = k\langle \mathbf{a}, \mathbf{a} \rangle$ untuk setiap skalar $k$'
  - key: "b"
    text: '$\langle \mathbf{a}, \mathbf{a} \rangle = 0$ ketika $\mathbf{a} = \mathbf{0}$'
  - key: "c"
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle = 0$ belum tentu $\mathbf{a}$ atau $\mathbf{b}$ vektor nol'
  - key: "d"
    text: '$\langle \mathbf{a}, \mathbf{b} \rangle - \langle \mathbf{b}, \mathbf{a} \rangle = 0$'
correct_choice: "a"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Berikut ini sifat hasil kali dalam, KECUALI...

## Hint

Test each identity with a concrete value of $k$, or expand $\langle k\mathbf{a}, k\mathbf{a} \rangle$ using homogeneity in both slots.

## Solution

- **a.** $\langle k\mathbf{a}, k\mathbf{a} \rangle = k^2\langle \mathbf{a}, \mathbf{a} \rangle$, not $k\langle \mathbf{a}, \mathbf{a} \rangle$. For $k = 2$ and $\mathbf{a} \neq \mathbf{0}$ the two sides are $4\|\mathbf{a}\|^2$ and $2\|\mathbf{a}\|^2$. This is **not** a property.
- **b.** True: $\langle \mathbf{0}, \mathbf{0} \rangle = 0$ by positivity (equality case).
- **c.** True: in $R^2$, $(1,0)$ and $(0,1)$ are orthogonal and both nonzero.
- **d.** True by symmetry: $\langle \mathbf{a}, \mathbf{b} \rangle = \langle \mathbf{b}, \mathbf{a} \rangle$.

The exception is **a**.
