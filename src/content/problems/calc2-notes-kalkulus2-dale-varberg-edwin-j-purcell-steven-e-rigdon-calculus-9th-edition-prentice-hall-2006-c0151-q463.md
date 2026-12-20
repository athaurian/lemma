---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q463
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 41
question_label: '41'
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

Prove that, if $f$ is continuous on $I$ and if $f'(x)$ exists and satisfies $f'(x) \ge 0$ on the interior of $I$, then $f$ is nondecreasing on $I$. Similarly, if $f'(x) \le 0$, then $f$ is nonincreasing on $I$.

## Hint

For $x_1 < x_2$ in $I$, apply the MVT: $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$ and the sign of $f'(c)$ decides.

## Solution

Let $x_1 < x_2$ be in $I$. $f$ is continuous on $[x_1,x_2]$ and differentiable on $(x_1,x_2)$, so there is $c \in (x_1,x_2)$ with
$$f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1).$$
If $f'(c) \ge 0$, then $f(x_2) \ge f(x_1)$: $f$ is nondecreasing. If $f'(c) \le 0$, then $f(x_2) \le f(x_1)$: $f$ is nonincreasing.

$$\boxed{f' \ge 0 \Rightarrow f \text{ nondecreasing}; \qquad f' \le 0 \Rightarrow f \text{ nonincreasing}}$$
