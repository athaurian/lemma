---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q449
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 27
question_label: '27'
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

Use the Mean Value Theorem to show that $s = 1/t$ decreases on any interval over which it is defined.

## Hint

On an interval not containing $0$, take $a < b$ and apply the MVT on $[a,b]$: $s(b) - s(a) = s'(c)(b-a)$ with $s'(c) = -1/c^2 < 0$.

## Solution

Let $I$ be any interval on which $s(t) = 1/t$ is defined, so $0 \notin I$, and let $a < b$ be two points of $I$. By the Mean Value Theorem there is $c \in (a,b)$ with
$$s(b) - s(a) = s'(c)\,(b - a) = -\frac{1}{c^2}(b-a).$$
Since $c \ne 0$ and $b - a > 0$, the right-hand side is negative, so $s(b) < s(a)$. As $a < b$ were arbitrary, $s$ is decreasing on $I$.

$$\boxed{s'(c) = -\frac{1}{c^2} < 0 \Rightarrow s(b) < s(a) \text{ for } a < b}$$
