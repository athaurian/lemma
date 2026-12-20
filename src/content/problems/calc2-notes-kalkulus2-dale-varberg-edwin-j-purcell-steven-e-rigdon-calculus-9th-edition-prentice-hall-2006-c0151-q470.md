---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q470
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 48
question_label: '48'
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

Use the Mean Value Theorem to show that the graph of a concave up function $f$ is always above its tangent line; that is, show that
$$f(x) > f(c) + f'(c)(x - c), \qquad x \ne c$$

## Hint

Fix $c$ and $x \ne c$. The MVT on the interval between $c$ and $x$ gives $\frac{f(x)-f(c)}{x-c} = f'(\xi)$ for some $\xi$ between them; use that $f'$ is increasing.

## Solution

Let $f$ be concave up ($f'' > 0$, so $f'$ is strictly increasing). Fix $c$ and let $x \ne c$.

If $x > c$: by the MVT on $[c,x]$ there is $\xi \in (c,x)$ with
$$\frac{f(x) - f(c)}{x - c} = f'(\xi).$$
Since $\xi > c$ and $f'$ is increasing, $f'(\xi) > f'(c)$, so
$$f(x) - f(c) > f'(c)(x - c).$$

If $x < c$: the MVT on $[x,c]$ gives $\xi \in (x,c)$ with
$$\frac{f(c) - f(x)}{c - x} = f'(\xi).$$
Now $\xi < c$ gives $f'(\xi) < f'(c)$, and multiplying by $c - x > 0$:
$$f(c) - f(x) < f'(c)(c - x),$$
which is the same as $f(x) - f(c) > f'(c)(x - c)$.

Hence in both cases $f(x) > f(c) + f'(c)(x-c)$ for $x \ne c$.

$$\boxed{f(x) > f(c) + f'(c)(x-c), \quad x \ne c}$$
