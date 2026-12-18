---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q57"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 57
question_label: "2.5 #9"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Suppose that a countably infinite number of buses, each containing a countably infinite number of guests, arrive at Hilbert's fully occupied Grand Hotel. Show that all the arriving guests can be accommodated without evicting any current guest.

## Hint

The set of pairs (bus, seat) is $\mathbb{Z}^+ \times \mathbb{Z}^+$, which is countable (Exercise 28). Enumerate the pairs and interleave them with the current guests.

## Solution

Number the buses $i = 1, 2, \dots$ and the guests on bus $i$ as $j = 1, 2, \dots$. The arriving guests correspond exactly to the pairs $(i,j) \in \mathbb{Z}^+ \times \mathbb{Z}^+$.

The pairing function $f(i,j) = \frac{(i+j-2)(i+j-1)}{2} + i$ is a bijection from $\mathbb{Z}^+ \times \mathbb{Z}^+$ to $\mathbb{Z}^+$ (Exercise 31), so the arriving guests can be enumerated as $h_1, h_2, \dots$ with $h_{f(i,j)}$ the $j$th guest of bus $i$.

Now move the current guest in room $n$ to room $2n$ and put $h_n$ in room $2n - 1$. The map $n \mapsto 2n$ is injective and the odd rooms are exactly the freed ones, so every current guest and every arriving guest is housed exactly once.
