---
id: "dm2-postclass-quiz-09-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 09 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-09-b"
question_number: 2
question_label: "2B"
points: 33
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 2)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 23 April 2026) as 2025/2026 Even."
  - "The sheet prints three versions side by side marked [AA], [BB], [CC]; this entry is [BB] (Tipe B)."
  - "The Hasse diagram is drawn in the source with the element numbers only; it was redrawn as TikZ (pipeline/diagrams_src/dm2-postclass-quiz-09-q05-fig1.tex) and checked against the source crop."
---

## Problem

Diketahui $A = \{1,2,3,4,5,6,7\}$ dan diberikan diagram Hasse dari poset $(A, R_2)$ berikut ini:

![Hasse diagram of the poset (A, R_2)](/diagrams/dm2-postclass-quiz-09-q05-fig1.svg)

a. [3] Batas bawah dari $\{1, 3\}$ adalah:
b. [3] Batas bawah terbesar dari $\{1, 3\}$ adalah:
c. [9] Batas atas dari $\{4, 1\}$ adalah:
d. [3] Batas atas terkecil dari $\{4, 1\}$ adalah:
e. [3] Elemen terkecil dari poset tersebut adalah:
f. [3] Elemen terbesar dari poset tersebut adalah:
g. [3] Elemen minimal dari poset tersebut adalah:
h. [6] Elemen maksimal dari poset tersebut adalah:

## Hint

Read the order off the diagram: $x \le y$ when an upward path runs from $x$ to $y$. Lower bounds of a set lie below every member, upper bounds lie above every member, and the GLB/LUB are the greatest lower and the least upper bound.

## Solution

The diagram gives the covering relations $4 \prec 1 \prec 5 \prec 7$, $4 \prec 2 \prec 6$ and $4 \prec 3 \prec 6$. Their transitive closure is

$$4 < 1 < 5 < 7, \qquad 4 < 2 < 6, \qquad 4 < 3 < 6,$$

and every other pair is incomparable. In particular $4$ lies below every element.

a. The lower bounds of $\{1,3\}$ are the elements below both $1$ and $3$: only $4$, since $1$ and $3$ are incomparable.
b. The greatest lower bound is $4$.
c. Every element is above $4$, so the upper bounds of $\{4,1\}$ are the elements above $1$: $1$, $5$, $7$.
d. The least upper bound is $1$.
e. The least element is $4$.
f. No greatest element exists, because $6$ and $7$ are incomparable.
g. The only minimal element is $4$.
h. The maximal elements are $6$ and $7$.

## Rubric Notes

Point weight printed in the source: SOAL 2 [33 poin].

Official answers, verbatim:

| Part | Weight | Answer |
| --- | --- | --- |
| a | 3 | 4 |
| b | 3 | 4 |
| c | 9 | 1,5,7 |
| d | 3 | 1 |
| e | 3 | 4 |
| f | 3 | tidak ada |
| g | 3 | 4 |
| h | 6 | 6,7 |
