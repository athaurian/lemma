---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q465
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

Prove that if $g'(x) = h'(x)$ for all $x$ in $(a,b)$ then
$$x_1 < x_2 \Rightarrow g(x_2) - g(x_1) = h(x_2) - h(x_1)$$
for all $x_1$ and $x_2$ in $(a,b)$. Hint: Apply Problem 41 with $f(x) = h(x) - g(x)$.

## Hint

The difference $h - g$ has zero derivative, so it is constant (Problem 29).

## Solution

Let $F(x) = h(x) - g(x)$. Then $F'(x) = h'(x) - g'(x) = 0$ on $(a,b)$, so by Problem 29, $F$ is constant: there is a $C$ with
$$h(x) - g(x) = C \text{ for all } x.$$
For any $x_1, x_2$:
$$h(x_2) - g(x_2) = h(x_1) - g(x_1) \Rightarrow h(x_2) - h(x_1) = g(x_2) - g(x_1).$$

$$\boxed{g(x_2) - g(x_1) = h(x_2) - h(x_1)}$$
