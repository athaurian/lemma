---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q447
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 25
question_label: '25'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Prove: If $f$ is continuous on $(a,b)$ and if $f'(x)$ exists and satisfies $f'(x) > 0$ except at one point $x_0$ in $(a,b)$, then $f$ is increasing on $(a,b)$. Hint: Consider $f$ on each of the intervals $(a, x_0]$ and $[x_0, b)$ separately.

## Hint

On each of $(a,x_0)$ and $(x_0,b)$ the derivative is positive everywhere. Use the Mean Value Theorem on each side, and continuity at $x_0$ to join the pieces.

## Solution

On $(a, x_0)$: $f$ is continuous and $f' > 0$, so for $a < x < y < x_0$ the MVT on $[x,y]$ gives $\frac{f(y)-f(x)}{y-x} = f'(c) > 0$, hence $f(x) < f(y)$: $f$ is strictly increasing on $(a, x_0)$.

On $(x_0, b)$: the same argument shows $f$ is strictly increasing on $(x_0, b)$.

Joining the pieces: since $f$ is continuous at $x_0$, for $x < x_0$,
$$f(x) \le \lim_{t \to x_0^-} f(t) = f(x_0)$$
(actually $f(x) < f(x_0)$ unless $f$ is constant on $[x, x_0]$, which is impossible since $f' > 0$ on $(a,x_0)$), and similarly $f(x_0) \le f(y)$ for $y > x_0$. Therefore for any $x < y$:
- if both are on the same side of $x_0$, they are strictly increasing;
- if $x < x_0 < y$, then $f(x) < f(x_0) < f(y)$.

In every case $x < y \Rightarrow f(x) < f(y)$: $f$ is increasing on $(a,b)$.

$$\boxed{f(x) < f(y) \text{ whenever } a < x < y < b}$$
