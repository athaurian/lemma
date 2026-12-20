---
id: 'alin-quiz-03-undated-q55'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 55
question_label: '55'
points: 1
language: "id"
topics:
  - 'inner-product-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'proyeksi orthogonal pada vektor lain'
  - key: 'b'
    text: 'jarak antara 2 vektor'
  - key: 'c'
    text: 'luas wilayah yang dibentuk 2 vektor'
  - key: 'd'
    text: 'sudut antara 2 vektor'
  - key: 'e'
    text: 'panjang vektor'
correct_choice: 'c'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 28)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Rumus berikut ini yang TIDAK dapat diturunkan dari operasi perkalian titik di $R^3$ adalah...

a. proyeksi orthogonal pada vektor lain

b. jarak antara 2 vektor

c. luas wilayah yang dibentuk 2 vektor

d. sudut antara 2 vektor

e. panjang vektor

## Hint

Which quantity needs a perpendicular direction, not just an angle and a length?

## Solution

The dot product gives the length $\|v\| = \sqrt{v \cdot v}$, the distance $\|u-v\|$, the angle through $\cos\theta = \frac{u \cdot v}{\|u\|\|v\|}$, and the projection $\frac{u \cdot v}{v \cdot v} v$. The area of the parallelogram spanned by two vectors in $R^3$ is $\|u \times v\|$, which uses the cross product: for $u = (1,0,0)$, $v = (0,1,0)$ the area is $1$, but the dot product alone is $0$ and gives no way to distinguish this pair from $(1,0,0)$ and $(0,2,0)$ in the same direction. Hence c cannot be derived from the dot product.
