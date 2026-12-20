---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q460
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 38
question_label: '38'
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

Prove that if $|f'(x)| \le M$ for all $x$ in $(a,b)$ and if $x_1$ and $x_2$ are any two points in $(a,b)$ then
$$|f(x_2) - f(x_1)| \le M|x_2 - x_1|.$$
Note: A function satisfying the above inequality is said to satisfy a Lipschitz condition with constant $M$. (Rudolph Lipschitz (1832-1903) was a German mathematician.)

## Hint

Assume $x_1 < x_2$ and apply the Mean Value Theorem on $[x_1,x_2]$, then take absolute values.

## Solution

Assume $x_1 < x_2$ (the other case is symmetric, and equality is trivial). $f$ is continuous on $[x_1,x_2]$ and differentiable on $(x_1,x_2)$, so the MVT gives $c \in (x_1,x_2)$ with
$$f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1).$$
Taking absolute values,
$$|f(x_2) - f(x_1)| = |f'(c)|\,|x_2 - x_1| \le M\,|x_2 - x_1|,$$
using $|f'(c)| \le M$.

$$\boxed{|f(x_2) - f(x_1)| \le M|x_2 - x_1|}$$
