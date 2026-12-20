---
id: "alin-quiz-fun-03-undated-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 7
question_label: "7"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 12)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (pp. 12-13)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Dua sembarang vektor di $P^3$, maka $\langle a,b \rangle = 2a_0 b_0 + 2a_1 b_1 - 7a_2 b_2 + 3a_3 b_3$ merupakan hasil kali dalam di $P^3$.

## Hint

Look for a nonzero polynomial whose weighted self-product cancels to zero.

## Solution

The form is symmetric and linear in each argument, so only positivity can fail. Take $a = 1 + x + x^2 + x^3$, whose coefficients are all $1$. Then

$$\langle a, a \rangle = 2 \cdot 1 \cdot 1 + 2 \cdot 1 \cdot 1 - 7 \cdot 1 \cdot 1 + 3 \cdot 1 \cdot 1 = 2 + 2 - 7 + 3 = 0,$$

although $a \neq 0$. Positivity requires $\langle a, a \rangle > 0$ for every nonzero $a$, so this form is not an inner product on $P^3$. The statement is SALAH.

## Rubric Notes

Official answer (verbatim): **SALAH**. Alasan: Aksioma 4 tidak dipenuhi.

Verbatim proof: Ambil $a = 1 + x + x^2 + x^3$. maka didapatkan, $\langle a,a \rangle = 2.1.1 + 2.1.1 - 7.1.1 + 3.1.1 = 2 + 2 - 7 + 3 = 0$. Hasil dari $\langle a,a \rangle = 0$ padahal $a \neq 0$ sehingga melanggar aksioma 4 dan terbukti bahwa $\langle a,b \rangle = 2a_0 b_0 + 2a_1 b_1 - 7a_2 b_2 + 3a_3 b_3$ bukan merupakan hasil kali dalam di $P^3$.
