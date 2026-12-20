---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q417
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

In each case, is it possible for a function $F$ with two continuous derivatives to satisfy the following properties? If so sketch such a function. If not, justify your answer.

(a) $F'(x) > 0$, $F''(x) > 0$, while $F(x) < 0$ for all $x$.
(b) $F''(x) < 0$, while $F(x) > 0$.
(c) $F''(x) < 0$, while $F'(x) > 0$.

## Hint

For (a) and (b) use that $F'$ is increasing (or decreasing) together with the tangent-line inequality, and ask what happens at $\pm\infty$. For (c) try a simple exponential.

## Solution

(a) Not possible. Since $F'' > 0$, $F'$ is increasing, so for any $a$, $F'(x) \ge F'(a) > 0$ for $x \ge a$. Then for $x > a$,
$$F(x) = F(a) + \int_a^x F'(t)\,dt \ge F(a) + F'(a)(x-a) \to +\infty,$$
contradicting $F(x) < 0$ for all $x$.

(b) Not possible. Since $F'' < 0$, $F'$ is decreasing. If $F'(a) < 0$ for some $a$, then for $x > a$,
$$F(x) \le F(a) + F'(a)(x-a) \to -\infty,$$
contradicting $F(x) > 0$. If $F'(a) > 0$ for some $a$, then for $x < a$ (where $F' \ge F'(a) > 0$),
$$F(x) = F(a) - \int_x^a F'(t)\,dt \le F(a) - F'(a)(a - x) \to -\infty,$$
again a contradiction. So $F' = 0$ everywhere, i.e. $F$ is constant, contradicting $F'' < 0$.

(c) Possible. For example $F(x) = -e^{-x}$: $F'(x) = e^{-x} > 0$ and $F''(x) = -e^{-x} < 0$. The graph is increasing and concave down, rising from $-\infty$ (as $x \to -\infty$) and flattening toward $0$ from below as $x \to +\infty$.

$$\boxed{\text{(a) impossible, (b) impossible, (c) possible, e.g. } F(x) = -e^{-x}}$$
