---
id: "alin-quiz-04-undated-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 25
question_label: "25"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Semua jawaban lainnya benar'
  - key: "b"
    text: 'Apakah suatu himpunan merupakan himpunan ortonormal'
  - key: "c"
    text: 'Apakah dua vektor membentuk sudut lancip'
  - key: "d"
    text: 'Berapa jarak suatu vektor ke vektor lainnya'
correct_choice: "a"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Berikut ini adalah kondisi/sifat yang dapat dinyatakan dalam hasil kali dalam:

## Hint

Express each property with inner products: orthonormality with $\langle \mathbf{u}_i, \mathbf{u}_j \rangle$, an acute angle with the sign of $\langle \mathbf{u}, \mathbf{v} \rangle$, and distance with $\langle \mathbf{u} - \mathbf{v}, \mathbf{u} - \mathbf{v} \rangle$.

## Solution

- **b.** A set $\{\mathbf{u}_1, \dots, \mathbf{u}_k\}$ is orthonormal exactly when $\langle \mathbf{u}_i, \mathbf{u}_j \rangle = \delta_{ij}$.
- **c.** The angle $\theta$ satisfies $\cos \theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$, so the angle is acute exactly when $\langle \mathbf{u}, \mathbf{v} \rangle > 0$.
- **d.** The distance is $\|\mathbf{u} - \mathbf{v}\| = \sqrt{\langle \mathbf{u} - \mathbf{v}, \mathbf{u} - \mathbf{v} \rangle}$.

All three are expressible through the inner product, so **a** ("Semua jawaban lainnya benar") is the answer.
