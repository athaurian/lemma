---
id: "alin-quiz-04-undated-q34"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 34
question_label: "34"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\|\mathbf{a} + \mathbf{b}\|^2 = \|\mathbf{a}\|^2 + \|\mathbf{b}\|^2$ jika $\mathbf{a}$ dan $\mathbf{b}$ ortogonal'
  - key: "b"
    text: '$\|\mathbf{a}\| + \|\mathbf{b}\| = \|\mathbf{a} + \mathbf{b}\|$'
  - key: "c"
    text: '$\|-\mathbf{a}\| = -\|\mathbf{a}\|$'
  - key: "d"
    text: '$\|m\mathbf{a} + n\mathbf{b}\| = m\|\mathbf{a}\| + n\|\mathbf{b}\|$ untuk setiap skalar $m$ dan $n$'
correct_choice: "a"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Berikut ini adalah sifat-sifat panjang vektor di ruang hasil kali dalam...

## Hint

Expand $\|\mathbf{a} + \mathbf{b}\|^2$ as $\langle \mathbf{a} + \mathbf{b}, \mathbf{a} + \mathbf{b} \rangle$ and test the other identities with simple vectors.

## Solution

- **a.** True: $\|\mathbf{a} + \mathbf{b}\|^2 = \|\mathbf{a}\|^2 + 2\langle \mathbf{a}, \mathbf{b} \rangle + \|\mathbf{b}\|^2$, and the middle term vanishes when $\mathbf{a} \perp \mathbf{b}$ (Pythagoras).
- **b.** False in general: for $\mathbf{a} = (1,0)$ and $\mathbf{b} = (0,1)$, the left side is $2$ while $\|\mathbf{a} + \mathbf{b}\| = \sqrt{2}$.
- **c.** False: $\|-\mathbf{a}\| = \|\mathbf{a}\| \ge 0$, not $-\|\mathbf{a}\|$ (which is negative when $\mathbf{a} \neq \mathbf{0}$).
- **d.** False: take $m = n = 1$ with non-parallel vectors, or $n = -1$: $\|-\mathbf{b}\| = \|\mathbf{b}\| \neq -\|\mathbf{b}\|$.

The correct property is **a**.
