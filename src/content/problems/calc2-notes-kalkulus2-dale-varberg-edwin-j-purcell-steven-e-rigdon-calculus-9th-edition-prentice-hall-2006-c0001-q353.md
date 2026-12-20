---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q353"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Let $F$ be any function whose domain contains $-x$ whenever it contains $x$. Prove each of the following.

(a) $F(x) - F(-x)$ is an odd function.
(b) $F(x) + F(-x)$ is an even function.
(c) $F$ can always be expressed as the sum of an odd and an even function.

## Hint

For (a) and (b), call the new function $H$ or $E$ and compare $H(-x)$ with $H(x)$. For (c), average the two functions from (a) and (b).

## Solution

Let $H(x) = F(x) - F(-x)$ and $E(x) = F(x) + F(-x)$. Their domains are symmetric about $0$.

(a) $H(-x) = F(-x) - F(-(-x)) = F(-x) - F(x) = -H(x)$, so $H$ is odd.

(b) $E(-x) = F(-x) + F(-(-x)) = F(-x) + F(x) = E(x)$, so $E$ is even.

(c) $F(x) = \dfrac{F(x) + F(-x)}{2} + \dfrac{F(x) - F(-x)}{2} = \dfrac{E(x)}{2} + \dfrac{H(x)}{2}$.
The first term is even and the second is odd, so every such $F$ is the sum of an even and an odd function.
