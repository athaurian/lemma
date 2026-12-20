---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q231
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 37
question_label: '37'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Prove that, if $f'(x)$ exists and is continuous on an interval $I$ and if $f'(x) \neq 0$ at all interior points of $I$, then either $f$ is increasing throughout $I$ or decreasing throughout $I$.

*Hint:* Use the Intermediate Value Theorem to show that there cannot be two points $x_1$ and $x_2$ of $I$ where $f'$ has opposite signs.

## Hint

A continuous function that never vanishes on an interval cannot change sign.

## Solution

By hypothesis $f'$ is continuous and nonzero at every interior point of $I$.

Suppose, toward a contradiction, that $f'(x_1) < 0 < f'(x_2)$ at two interior points $x_1, x_2$. The Intermediate Value Theorem applied to the continuous function $f'$ on the interval between $x_1$ and $x_2$ produces a point $c$ where $f'(c) = 0$, contradicting the hypothesis. The same contradiction arises if $f'(x_1) > 0 > f'(x_2)$. Hence $f'$ has one fixed sign on the interior of $I$.

- If $f' > 0$ at every interior point, then by the Monotonicity Theorem $f$ is increasing on $I$.
- If $f' < 0$ at every interior point, then $f$ is decreasing on $I$.

So $f$ is either increasing throughout $I$ or decreasing throughout $I$. $\blacksquare$
