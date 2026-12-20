---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q451
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 29
question_label: '29'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Prove that if $F'(x) = 0$ for all $x$ in $(a,b)$ then there is a constant $C$ such that $F(x) = C$ for all $x$ in $(a,b)$. Hint: Let $G(x) = 0$ and apply Theorem B.

## Hint

Apply the Mean Value Theorem to $F$ on an interval $[x_0, x]$: $F(x) - F(x_0) = F'(c)(x - x_0) = 0$.

## Solution

Fix any $x_0 \in (a,b)$. For any $x \in (a,b)$ with $x \ne x_0$, the MVT on the interval between $x_0$ and $x$ gives a $c$ between them with
$$F(x) - F(x_0) = F'(c)\,(x - x_0) = 0.$$
Hence $F(x) = F(x_0)$ for every $x$: $F$ is constant, $F(x) = C$ with $C = F(x_0)$.

$$\boxed{F \equiv C \text{ on } (a,b)}$$
