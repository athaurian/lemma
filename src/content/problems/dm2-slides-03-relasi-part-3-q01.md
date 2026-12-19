---
id: "dm2-slides-03-relasi-part-3-q01"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi - Part 3"
paper_slug: "dm2-slides-03-relasi-part-3"
question_number: 1
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "relations"
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-3-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 3.pdf (pp. 12-16)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Contoh 1 prints only the poset. Building its Hasse diagram is the activity named by the heading, and the following slides carry it out step by step."
---

## Problem

Pembentukan Diagram Hasse

Contoh 1

- Diberikan sebuah poset $(A, \mid)$ di mana
  - Himpunan $A = \{1, 2, 3, 4, 5, 6\}$ dan;
  - Relasi $\mid = \{(a, b) \mid a \in A,\ b \in A,\ b \bmod a = 0\}$ sehingga

$$\mid = \{(1,1), (1,2), (1,3), (1,4), (1,5), (1,6), (2,2), (2,4), (2,6), (3,3), (3,6), (4,4), (5,5), (6,6)\}$$

## Hint

In a divisibility poset only the covering pairs remain in the Hasse diagram: draw $b$ above $a$ when $a \mid b$ and no element of $A$ lies strictly between them.

## Solution

A pair with $a \mid b$ and $a \neq b$ is a covering pair exactly when $b/a$ is prime. If $b/a = pq$ with $p, q > 1$, then $a \mid ap \mid b$ with $ap$ in $A$, so the edge is a shortcut. If $b/a$ is prime, no element of $A$ lies strictly between $a$ and $b$.

- $2, 3, 5$ cover $1$.
- $4$ and $6$ cover $2$.
- $6$ covers $3$.
- $4, 5, 6$ are maximal, so nothing above them is in $A$.

After removing the loops and every shortcut edge, the covering pairs are

$$\{(1,2), (1,3), (1,5), (2,4), (2,6), (3,6)\},$$

which gives the Hasse diagram, with levels $1$, then $2, 3, 5$, then $4, 6$ from bottom to top:

![Hasse diagram of the divisibility poset on {1, 2, 3, 4, 5, 6}](/diagrams/dm2-slides-03-relasi-part-3-q01-fig1.svg)
