---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q464
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 42
question_label: '42'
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

Prove that if $f(x) \ge 0$ and $f'(x) \ge 0$ on $I$, then $f^2$ is nondecreasing on $I$.

## Hint

Differentiate $f^2$ with the chain rule and apply Problem 41 to the function $f^2$.

## Solution

Let $F(x) = f(x)^2$. Then
$$F'(x) = 2f(x)f'(x) \ge 0$$
on the interior of $I$, since both factors are nonnegative. By Problem 41 (with $\ge$ in place of $>$), $F = f^2$ is nondecreasing on $I$.

$$\boxed{(f^2)' = 2ff' \ge 0 \Rightarrow f^2 \text{ nondecreasing}}$$
