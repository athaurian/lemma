---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$P_2$'
  - key: "b"
    text: '$P_3$'
  - key: "c"
    text: '$P_4$'
  - key: "d"
    text: '$P_7$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

$P_6$ merupakan subruang dari ...

a. $P_2$

b. $P_3$

c. $P_4$

d. $P_7$

## Hint

$P_n$ is the space of polynomials of degree at most $n$. A polynomial of degree at most 6 also has degree at most 7.

## Solution

$P_n = \{a_0 + a_1 x + \cdots + a_n x^n\}$ is a vector space of dimension $n+1$, and $P_n \subseteq P_m$ exactly when $n \le m$. Since $6 \le 7$, $P_6$ is a subspace of $P_7$: it contains $0$ and is closed under addition and scalar multiplication. The spaces $P_2$, $P_3$ and $P_4$ are subsets of $P_6$ of smaller dimension, not superspaces of it.

## Rubric Notes

Official answer (p. 11): d. P7. The source notes: "P7: himpunan semua suku banyak berderajat paling banyak 7".
