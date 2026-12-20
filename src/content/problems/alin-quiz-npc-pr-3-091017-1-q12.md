---
id: "alin-quiz-npc-pr-3-091017-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 12
question_label: "B.5"
points: 5
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "||v|| = sqrt(v . v)"
  - "5/2"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
  - "The components of a were read from the page render: a = (sqrt(5), 1/2, -1)."
---

## Problem

5. [5] Rumus untuk menghitung norm suatu vektor sebagai hasil kali titik adalah ….. dan norm dari $\vec{a} = \left(\sqrt{5}, \dfrac{1}{2}, -1\right)$ adalah ….

## Hint

The norm is the square root of the dot product of a vector with itself.

## Solution

For any vector $v$,

$$\lVert v \rVert = \sqrt{v \cdot v}.$$

For $\vec{a} = \left(\sqrt{5}, \frac{1}{2}, -1\right)$:

$$\vec{a} \cdot \vec{a} = (\sqrt{5})^2 + \left(\frac{1}{2}\right)^2 + (-1)^2 = 5 + \frac{1}{4} + 1 = \frac{25}{4},$$

so

$$\lVert \vec{a} \rVert = \sqrt{\frac{25}{4}} = \frac{5}{2}.$$
