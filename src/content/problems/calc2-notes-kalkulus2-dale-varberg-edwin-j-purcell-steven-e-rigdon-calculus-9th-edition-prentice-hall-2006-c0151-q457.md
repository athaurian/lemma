---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q457
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 35
question_label: '35'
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

Let $f$ have a derivative on an interval $I$. Prove that between successive distinct zeros of $f'$ there can be at most one zero of $f$. Hint: Try a proof by contradiction and use Rolle's Theorem (Problem 22).

## Hint

Suppose $f'$ has no zeros between $z_1 < z_2$ but $f$ had two zeros $x_1 < x_2$ in between. Rolle applied to $f$ on $[x_1,x_2]$ would create a zero of $f'$ strictly inside $(z_1,z_2)$.

## Solution

Let $z_1 < z_2$ be two successive zeros of $f'$ (so $f'$ has no zero in $(z_1,z_2)$). Suppose, for contradiction, that $f$ has two zeros $x_1 < x_2$ with $z_1 \le x_1 < x_2 \le z_2$ (and thus $x_1, x_2 \in (z_1, z_2)$ unless they coincide with the endpoints).

By Rolle's Theorem applied to $f$ on $[x_1,x_2]$ (continuous and differentiable, $f(x_1) = f(x_2) = 0$), there is $c \in (x_1,x_2)$ with
$$f'(c) = 0.$$
But $c \in (z_1, z_2)$, contradicting that $z_1$ and $z_2$ are successive zeros of $f'$.

Hence there is at most one zero of $f$ between $z_1$ and $z_2$.

$$\boxed{\text{a second zero of } f \text{ would force another zero of } f' \text{ in between}}$$
