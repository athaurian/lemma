---
id: "alin-quiz-fun-03-undated-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Simetris'
  - key: "b"
    text: 'Homogen'
  - key: "c"
    text: 'Asosiatif'
  - key: "d"
    text: 'Positif'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 8)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Berikut aksioma yang harus dipenuhi oleh ruang hasil kali dalam pada suatu ruang vektor, kecuali....

a. Simetris

b. Homogen

c. Asosiatif

d. Positif

## Hint

An inner product takes two vectors and returns a scalar. Which listed word would need three vectors to make sense?

## Solution

An inner product on a real vector space satisfies four axioms:

1. Symmetry: $\langle u, v \rangle = \langle v, u \rangle$.
2. Additivity: $\langle u + v, w \rangle = \langle u, w \rangle + \langle v, w \rangle$.
3. Homogeneity: $\langle k u, v \rangle = k \langle u, v \rangle$.
4. Positivity: $\langle v, v \rangle \ge 0$, with $\langle v, v \rangle = 0$ if and only if $v = 0$.

Associativity is not among them, and $\langle u, \langle v, w \rangle \rangle$ is not even defined because $\langle v, w \rangle$ is a scalar. Hence c.

## Rubric Notes

Official answer (verbatim): **C**.

Verbatim recall: the source lists 1. $\langle u, v \rangle = \langle v, u \rangle$ (aksioma simetris), 2. $\langle u + v, w \rangle = \langle u, w \rangle + \langle v, w \rangle$ (aksioma aditif), 3. $\langle k u, v \rangle = k \langle u, v \rangle$ (aksioma homogen), 4. $\langle v, v \rangle \ge 0$ dengan $\langle v, v \rangle = 0$ jika dan hanya jika $v = 0$ (aksioma positif).
