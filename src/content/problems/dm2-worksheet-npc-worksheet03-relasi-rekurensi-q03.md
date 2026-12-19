---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q03"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet03-relasi-rekurensi-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, so points is null."
  - "The recurrence, the initial conditions, and the count 21 were checked by brute force over all ternary strings up to length 6."
---

## Problem

Temukan relasi rekurensi yang memodelkan banyaknya ternary string dengan panjang $n$ yang TIDAK mengandung substring 000

Berapa syarat awal untuk relasi rekurensi tersebut?

Berapa jumlah ternary string panjang 5 yang mengandung substring 000?

## Hint

Split a valid string by the zeros at its end: it ends in a nonzero digit, in one zero, or in two zeros, and the prefix before that tail is again valid.

## Solution

Let $a_n$ be the number of ternary strings of length $n$ over $\{0,1,2\}$ that do not contain $000$.

Every valid string of length $n \ge 3$ ends in exactly one of these ways:

- a nonzero digit (2 choices) after a valid prefix of length $n-1$
- a nonzero digit followed by $0$ (2 choices) after a valid prefix of length $n-2$
- a nonzero digit followed by $00$ (2 choices) after a valid prefix of length $n-3$

No valid string can end in three zeros, and the prefix before the final tail is valid again, so
$$a_n = 2a_{n-1} + 2a_{n-2} + 2a_{n-3}, \qquad n \ge 3.$$

Initial conditions: $a_0 = 1$ (the empty string), $a_1 = 3$ (the strings $0, 1, 2$), and $a_2 = 9$ (every length-2 string is valid since $000$ has length 3). As a check, $a_3 = 2\cdot 9 + 2\cdot 3 + 2\cdot 1 = 26$, which is $27 - 1$, as expected.

For length 5: $a_4 = 2\cdot 26 + 2\cdot 9 + 2\cdot 3 = 76$ and $a_5 = 2\cdot 76 + 2\cdot 26 + 2\cdot 9 = 222$. The total number of ternary strings of length 5 is $3^5 = 243$. Of these, $222$ avoid $000$, which means the number containing $000$ is
$$243 - 222 = 21.$$