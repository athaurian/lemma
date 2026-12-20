---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q450
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 28
question_label: '28'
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

Use the Mean Value Theorem to show that $s = 1/t^2$ decreases on any interval to the right of the origin.

## Hint

For $0 < a < b$, apply the MVT: $s(b) - s(a) = s'(c)(b-a)$ with $s'(c) = -2/c^3 < 0$ for $c > 0$.

## Solution

Let $0 < a < b$. $s(t) = 1/t^2$ is continuous on $[a,b]$ and differentiable on $(a,b)$, with $s'(t) = -2/t^3$. The MVT gives a $c \in (a,b)$ with
$$s(b) - s(a) = -\frac{2}{c^3}(b - a).$$
Since $c > 0$, the right side is negative, so $s(b) < s(a)$: $s$ is decreasing on $(0,\infty)$.

$$\boxed{s'(t) = -\frac{2}{t^3} < 0 \text{ for } t > 0 \Rightarrow s \text{ is decreasing there}}$$
