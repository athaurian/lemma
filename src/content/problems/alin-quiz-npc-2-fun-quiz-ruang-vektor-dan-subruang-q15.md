---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 15
question_label: "15"
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

$H = \{f(x) = 0, x \text{ bilangan nyata}\}$ adalah subruang $C[0, 1]$

## Hint

First identify exactly which functions belong to $H$, then check the subspace criteria.

## Solution

$H$ is the set of functions that are zero at every real $x$, that is, $H = \{0\}$ as a subset of $C[0,1]$. It is nonempty since the zero function belongs to it. If $f, g \in H$ and $k$ is a scalar, then for every $x$

$$(f + g)(x) = f(x) + g(x) = 0 + 0 = 0, \qquad (kf)(x) = k f(x) = k \cdot 0 = 0,$$

so $f + g \in H$ and $kf \in H$. Hence $H$ is a subspace of $C[0,1]$ and the statement is BENAR.

## Rubric Notes

Official answer (p. 22): BENAR.

Reason given in the source: "H bukan himpunan kosong. H memiliki satu anggota yaitu 0 = f(x) = 0. Tertutup terhadap jumlahan. Jumlahan 0 + 0 = f(x) + f(x) = 0 + 0 = 0 yang merupakan anggota dari H. Tertutup terhadap perkalian dengan skalar. Perkalian dengan skalar k 0 = (k f)(x) = k f(x) = k 0 = 0 yang merupakan anggota dari H".
