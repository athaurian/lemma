---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.1 - The Area of a Plane Region"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 36
question_label: "5.1 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 281)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove Cavalieri's Principle. (Bonaventura Cavalieri (1598-1647) developed this principle in 1635.) If two regions have the same height at every $x$ in $[a,b]$, then they have the same area (see Figure 13).

## Hint

Write each region as the area under a height function and compare the two definite integrals.

## Solution

Let the two regions sit over $[a,b]$ with vertical cross-section lengths $h_1(x)$ and $h_2(x)$, and suppose $h_1(x) = h_2(x) = h(x) \ge 0$ for every $x \in [a,b]$.

By the definition of area as the integral of vertical slice length, the area of region $i$ is
$$A_i = \int_a^b h_i(x)\,dx.$$
Since $h_1 = h_2$ as functions, the integrals are equal:
$$A_1 = \int_a^b h(x)\,dx = A_2.$$
So the regions have the same area. (The same argument works with horizontal slices, and it generalizes to any family of parallel cross sections.) $\blacksquare$
