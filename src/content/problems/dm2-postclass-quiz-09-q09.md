---
id: "dm2-postclass-quiz-09-q09"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 09 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-09-c"
question_number: 3
question_label: "3C"
points: 32
language: "id"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 3)"
references:
  - kind: "problem"
    label: "Soal 2"
    id: "dm2-postclass-quiz-09-q06"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 23 April 2026) as 2025/2026 Even."
  - "The sheet prints three versions side by side marked [AA], [BB], [CC]; this entry is [CC] (Tipe C)."
  - "The problem uses the poset (A, R_2) of Soal 2 C, and the diagram is referenced instead of repeated."
---

## Problem

Tentukan poset $(B, R_3)$ yang memenuhi keempat syarat ini sekaligus:

i. $B \subset A$  
ii. $R_3 \subset R_2$  
iii. $|B| = 4$  
iv. $R_3$ merupakan lattice

a. [4] Buatkan diagram Hasse dari poset tersebut
b. [10] Tuliskan semua anggota poset tersebut
c. [18] Buktikan bahwa untuk setiap pasangan bilangan di $B$, terdapat GLB (greatest lower bound) dan LUB (least upper bound)

## Hint

A finite poset is a lattice when every two elements have a greatest lower bound and a least upper bound. In the Hasse diagram of $(A,R_2)$ from Soal 2, a four-element diamond is a safe choice, since every pair in it stays bounded.

## Solution

Take $B = \{3,4,5,6\}$ and

$$R_3 = \{(3,3), (4,4), (5,5), (6,6), (6,5), (6,3), (6,4), (5,4), (3,4)\}.$$

Then $B \subset A$ and $|B| = 4$. Every pair of $R_3$ belongs to $R_2$: $6 \prec 5$, $6 \prec 3$, $5 \prec 4$, $3 \prec 4$ are Hasse edges of the diagram of $(A,R_2)$ in Soal 2, and the remaining pairs follow by transitivity.

a. Hasse diagram:

![Hasse diagram of the poset (B, R_3)](/diagrams/dm2-postclass-quiz-09-q09-fig1.svg)

b. The elements are $B = \{3,4,5,6\}$ and the relation is $R_3 = \{(3,3), (4,4), (5,5), (6,6), (6,5), (6,3), (6,4), (5,4), (3,4)\}$.

c. Pair by pair:

| Pair | GLB | LUB |
| --- | --- | --- |
| $\{6,5\}$ | 6 | 5 |
| $\{6,3\}$ | 6 | 3 |
| $\{6,4\}$ | 6 | 4 |
| $\{5,3\}$ | 6 | 4 |
| $\{5,4\}$ | 5 | 4 |
| $\{3,4\}$ | 3 | 4 |

The only incomparable pair is $\{5,3\}$: its lower bounds are $\{6\}$ and its upper bounds are $\{4\}$, giving GLB $6$ and LUB $4$. Every other pair is comparable, and for $x < y$ the GLB is $x$ and the LUB is $y$. Hence every pair in $B$ has both GLB and LUB, so $(B,R_3)$ is a lattice.

## Rubric Notes

Point weights printed in the source: a. [4], b. [10], c. [18] (SOAL 3 [32 poin]).

Official answer options ("Bisa ada jawaban" = possible answers), with the diagrams described in words:

a) Two example diagrams are drawn: the chain $6 \prec 2 \prec 7 \prec 1$, or the diamond $6 \prec 5$, $6 \prec 3$, $5 \prec 4$, $3 \prec 4$.

b) $\{(6,6),(2,2),\{7,7),(1,1),(6,2),(6,7),(6,1),(2,7),(2,1),(7,1)\}$ atau $\{(4,4),(5,5),(3,3),(6,6),(6,5),(6,3),(6,6),(5,4),(3,4)\}$

c) GLB/LUB for every pair of the first example:

| Pair | GLB | LUB |
| --- | --- | --- |
| {6,2} | 6 | 2 |
| {6,7} | 6 | 7 |
| {6,1} | 6 | 1 |
| {2,7} | 2 | 7 |
| {2,1} | 2 | 1 |
| {7,1} | 7 | 1 |

GLB/LUB for every pair of the second example (right of ATAU):

| Pair | GLB | LUB |
| --- | --- | --- |
| {6,5} | 6 | 5 |
| {6,3} | 6 | 3 |
| {6,4} | 6 | 4 |
| {5,3} | 6 | 4 |
| {5,4} | 5 | 4 |
| {3,4} | 3 | 4 |
