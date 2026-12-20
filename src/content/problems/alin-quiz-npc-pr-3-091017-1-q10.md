---
id: "alin-quiz-npc-pr-3-091017-1-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 3 Aljabar Linier"
paper_slug: "alin-pr-3-091017-1"
question_number: 10
question_label: "B.3"
points: 5
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "6"
  - "{1, x, x^2, x^3, x^4, x^5}"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-3-091017-1-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 3_091017 (1).pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term are not printed. The deadline line only gives Kamis, 19 Oktober 2017."
---

## Problem

3. [5] Dimensi dari $P^{5}$ (ruang vektor yang berisi semua fungsi polinomial berderajat paling tinggi 5) adalah ….. dan salah satu basisnya adalah …..

## Hint

A polynomial of degree at most $5$ has six coefficients, one for each power from $0$ to $5$.

## Solution

Every polynomial of degree at most $5$ has the form

$$p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3 + a_4 x^4 + a_5 x^5,$$

so it is a unique linear combination of $1, x, x^2, x^3, x^4, x^5$. Hence

$$\dim P^5 = 6,$$

and one basis is

$$\{1, x, x^2, x^3, x^4, x^5\}.$$
