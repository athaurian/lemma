---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q444
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 22
question_label: '22'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

(Rolle's Theorem) If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, and if $f(a) = f(b)$, then there is at least one number $c$ in $(a,b)$ such that $f'(c) = 0$. Show that Rolle's Theorem is just a special case of the Mean Value Theorem. (Michel Rolle (1652-1719) was a French mathematician.)

## Hint

Apply the Mean Value Theorem to $f$ and use the extra assumption $f(a) = f(b)$.

## Solution

The hypotheses of Rolle's Theorem (continuity on $[a,b]$, differentiability on $(a,b)$) are exactly the hypotheses of the Mean Value Theorem. By the MVT there is a $c \in (a,b)$ with
$$f'(c) = \frac{f(b) - f(a)}{b - a}.$$
But $f(b) = f(a)$, so the right side is $\frac{0}{b-a} = 0$, hence $f'(c) = 0$.

Thus Rolle's Theorem is precisely the MVT with the additional hypothesis $f(a) = f(b)$.

$$\boxed{\text{MVT with } f(a)=f(b) \text{ gives } f'(c) = \frac{f(b)-f(a)}{b-a} = 0}$$
