---
id: "alin-quiz-04-undated-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 22
question_label: "22"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Jarak $\mathbf{u}$ ke $\mathbf{w}$ kurang dari atau sama dengan jumlahan jarak $\mathbf{u}$ ke $\mathbf{v}$ dan jarak $\mathbf{v}$ ke $\mathbf{w}$'
  - key: "b"
    text: 'Jarak $\mathbf{u}$ ke $\mathbf{v}$ sama dengan jarak $\mathbf{v}$ ke $\mathbf{u}$'
  - key: "c"
    text: 'Jika jarak dari $\mathbf{u}$ ke $\mathbf{v}$ sama dengan jarak $-\mathbf{v}$ ke $\mathbf{u}$, maka $\langle \mathbf{u}, \mathbf{v} \rangle = 0$'
  - key: "d"
    text: 'Jarak $\mathbf{u}$ ke $\mathbf{v}$ sama dengan $2\|\mathbf{u}\|$, maka $\mathbf{u}$ dan $\mathbf{v}$ searah'
correct_choice: "d"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Berikut ini sifat tentang jarak antara dua vektor $\mathbf{u}$ dan $\mathbf{v}$, KECUALI...

## Hint

Distance is $\|\mathbf{u} - \mathbf{v}\|$. Test the last claim with a small counterexample, for instance $\mathbf{u} = (1,0)$ and $\mathbf{v} = (-1,0)$.

## Solution

- **a.** True: $\|\mathbf{u} - \mathbf{w}\| = \|(\mathbf{u} - \mathbf{v}) + (\mathbf{v} - \mathbf{w})\| \le \|\mathbf{u} - \mathbf{v}\| + \|\mathbf{v} - \mathbf{w}\|$ (triangle inequality).
- **b.** True: $\|\mathbf{u} - \mathbf{v}\| = \|\mathbf{v} - \mathbf{u}\|$.
- **c.** True: $\|\mathbf{u} - \mathbf{v}\|^2 = \|\mathbf{u}\|^2 - 2\langle \mathbf{u}, \mathbf{v} \rangle + \|\mathbf{v}\|^2$ and $\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + 2\langle \mathbf{u}, \mathbf{v} \rangle + \|\mathbf{v}\|^2$. Equality forces $4\langle \mathbf{u}, \mathbf{v} \rangle = 0$.
- **d.** False: with $\mathbf{u} = (1,0)$ and $\mathbf{v} = (-1,0)$, $\|\mathbf{u} - \mathbf{v}\| = 2 = 2\|\mathbf{u}\|$, yet $\mathbf{v} = -\mathbf{u}$ points in the opposite direction. Another counterexample: $\mathbf{u} = (1,0)$, $\mathbf{v} = (1,2)$ gives $\|\mathbf{u} - \mathbf{v}\| = 2 = 2\|\mathbf{u}\|$, and the vectors are not even collinear.

The exception is **d**.
