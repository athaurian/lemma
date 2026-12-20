---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q455
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 33
question_label: '33'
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

Prove: Let $f$ be continuous on $[a,b]$ and differentiable on $(a,b)$. If $f(a)$ and $f(b)$ have opposite signs and if $f'(x) \ne 0$ for all $x$ in $(a,b)$, then the equation $f(x) = 0$ has one and only one solution between $a$ and $b$. Hint: Use the Intermediate Value Theorem and Rolle's Theorem (Problem 22).

## Hint

The Intermediate Value Theorem gives existence. For uniqueness, suppose there were two solutions and apply Rolle's Theorem between them, contradicting $f' \ne 0$.

## Solution

Existence: $f$ is continuous on $[a,b]$ and $f(a)$, $f(b)$ have opposite signs, so $0$ lies between the values $f(a)$ and $f(b)$. By the Intermediate Value Theorem there is at least one $x \in (a,b)$ with $f(x) = 0$.

Uniqueness: suppose $x_1 < x_2$ both satisfy $f(x_1) = f(x_2) = 0$. Then $f$ is continuous on $[x_1,x_2]$ and differentiable on $(x_1,x_2)$ with equal values at the endpoints, so by Rolle's Theorem there is $c \in (x_1,x_2)$ with $f'(c) = 0$ - contradicting the hypothesis $f'(x) \ne 0$ on $(a,b)$.

Hence there is exactly one solution.

$$\boxed{\text{IVT gives existence, Rolle gives uniqueness}}$$
