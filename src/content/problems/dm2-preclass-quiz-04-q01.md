---
id: "dm2-preclass-quiz-04-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 04 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-04"
question_number: 1
question_label: "1"
points: 27.5
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "n-1"
  - "b"
  - "n-2"
  - "c"
  - "n-3"
  - "d"
  - "1"
  - "2"
  - "4"
  - "24"
  - "274"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 04_ Attempt review.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 1 correct (27.50/27.50). The question spans pages 2 and 3."
  - "Mathematical expressions are drawn as glyphs without a Unicode mapping and are absent from the text layer. They were transcribed from page renders, including a 300-DPI crop of the formula region."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Ada berapa banyak cara melewati $n$ buah anak tangga jika seseorang dapat melewati anak tangga dengan cara melalui satu anak tangga, dua anak tangga, atau tiga anak tangga dalam sekali melangkah? Berikut ini salah satu ide untuk memodelkan relasi rekurensi yang merepresentasikan permasalahan di atas.

**Definisi 1:** $a_n$ menyatakan banyaknya cara melewati $n$ buah anak tangga sesuai deskripsi yang disebutkan di soal.

**Kasus 1: Jika seseorang telah melalui satu buah anak tangga pertama**

- Tersisa sebanyak [Blank] anak tangga untuk dilalui.
- Berdasarkan Definisi 1, banyak cara untuk melewati anak tangga tersisa adalah [Blank]. (Pilih huruf sesuai opsi yang tepat dari beberapa opsi yang disediakan berikut).

a. $a_n$ b. $a_{n-1}$ c. $a_{n-2}$ d. $a_{n-3}$

**Kasus 2: Jika seseorang telah melalui dua buah anak tangga pertama**

- Tersisa sebanyak [Blank] anak tangga untuk dilalui.
- Berdasarkan Definisi 1, banyak cara untuk melewati anak tangga tersisa adalah [Blank]. (Pilih huruf sesuai opsi yang tepat dari beberapa opsi yang disediakan berikut).

a. $a_n$ b. $a_{n-1}$ c. $a_{n-2}$ d. $a_{n-3}$

**Kasus 3: Jika seseorang telah melalui tiga buah anak tangga pertama**

- Tersisa sebanyak [Blank] anak tangga untuk dilalui.
- Berdasarkan Definisi 1, banyak cara untuk melewati anak tangga tersisa adalah [Blank]. (Pilih huruf sesuai opsi yang tepat dari beberapa opsi yang disediakan berikut).

a. $a_n$ b. $a_{n-1}$ c. $a_{n-2}$ d. $a_{n-3}$

Berikut ini adalah syarat awal yang diperlukan untuk melengkapi relasi rekurensi dari kasus-kasus yang telah didefinisikan.

- Untuk melalui satu buah anak tangga, ada sebanyak [Blank] cara yang dapat ditempuh.
- Untuk melalui dua buah anak tangga, ada sebanyak [Blank] cara yang dapat ditempuh.
- Untuk melalui tiga buah anak tangga, ada sebanyak [Blank] cara yang dapat ditempuh.

Dengan demikian, berdasarkan beberapa kasus yang telah diidentifikasi dan melihat syarat awalnya, berlaku:

- Untuk melalui 6 buah anak tangga, terdapat [Blank] cara yang dapat ditempuh.
- Untuk melalui 10 buah anak tangga, terdapat [Blank] cara yang dapat ditempuh.

## Hint

Let $a_n$ be the number of ways to climb $n$ stairs. The last step of a climb covers one, two, or three stairs, which splits the climbs into three groups and relates $a_n$ to $a_{n-1}$, $a_{n-2}$, and $a_{n-3}$.

## Solution

Let $a_n$ be the number of ways to climb $n$ stairs when a step covers one, two, or three stairs.

Any climb of $n \ge 4$ stairs ends with a final step of one, two, or three stairs. Removing that last step yields a climb of $n-1$, $n-2$, or $n-3$ stairs respectively, and every shorter climb extends uniquely this way, so

$$a_n = a_{n-1} + a_{n-2} + a_{n-3}.$$

The initial values are counted directly:

| $n$ | $a_n$ | Climbs |
| --- | --- | --- |
| 1 | 1 | $(1)$ |
| 2 | 2 | $(1,1)$, $(2)$ |
| 3 | 4 | $(1,1,1)$, $(1,2)$, $(2,1)$, $(3)$ |

Iterating the recurrence:

| $n$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $a_n$ | 7 | 13 | 24 | 44 | 81 | 149 | 274 |

Hence $a_6 = 24$ and $a_{10} = 274$.

## Rubric Notes

Point weight printed in the source: 27.50, attempt scored 27.50/27.50 (Question 1, state Correct).

Official accepted values (every blank marked correct in the review, in reading order):

| Blank | Official value |
| --- | --- |
| Kasus 1: sisa anak tangga | n-1 |
| Kasus 1: pilihan | b ($a_{n-1}$) |
| Kasus 2: sisa anak tangga | n-2 |
| Kasus 2: pilihan | c ($a_{n-2}$) |
| Kasus 3: sisa anak tangga | n-3 |
| Kasus 3: pilihan | d ($a_{n-3}$) |
| Syarat awal: 1 anak tangga | 1 |
| Syarat awal: 2 anak tangga | 2 |
| Syarat awal: 3 anak tangga | 4 |
| 6 anak tangga | 24 |
| 10 anak tangga | 274 |

All numeric values were re-checked with Python by iterating the recurrence.