---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q458
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 36
question_label: '36'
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

Let $g$ be continuous on $[a,b]$ and suppose that $g''(x)$ exists for all $x$ in $(a,b)$. Prove that if there are three values of $x$ in $[a,b]$ for which $g(x) = 0$ then there is at least one value of $x$ in $(a,b)$ such that $g''(x) = 0$.

## Hint

Apply Rolle's Theorem twice: first to $g$ (getting two zeros of $g'$), then to $g'$.

## Solution

Let $x_1 < x_2 < x_3$ be three zeros of $g$ in $[a,b]$.

- On $[x_1,x_2]$: $g$ is continuous and differentiable (as $g''$ exists), with $g(x_1) = g(x_2) = 0$, so Rolle gives $c_1 \in (x_1,x_2)$ with $g'(c_1) = 0$.
- On $[x_2,x_3]$: similarly, Rolle gives $c_2 \in (x_2,x_3)$ with $g'(c_2) = 0$.

Now $g'$ is continuous on $[c_1,c_2]$ (since $g''$ exists there) and differentiable on $(c_1,c_2)$, with $g'(c_1) = g'(c_2) = 0$. Rolle applied to $g'$ gives $c \in (c_1,c_2) \subset (a,b)$ with
$$g''(c) = 0.$$

$$\boxed{\exists\, c \in (a,b): \ g''(c) = 0}$$
