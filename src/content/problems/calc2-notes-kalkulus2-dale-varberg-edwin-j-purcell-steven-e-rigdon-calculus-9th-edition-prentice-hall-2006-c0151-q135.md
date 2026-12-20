---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q135
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 49
question_label: '49'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q135.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Given that $D_t|t|=\dfrac{|t|}{t}$, $t\ne 0$, find a formula for

- (a) $D_\theta|\sin \theta|$
- (b) $D_\theta|\cos \theta|$

## Hint

Chain rule: $D_\theta|u|=\dfrac{|u|}{u}\,u'$ with $u=\sin\theta$ or $u=\cos\theta$.

## Solution

By the chain rule with $u=\sin\theta$ and $u=\cos\theta$ respectively:

**(a)** $D_\theta|\sin\theta|=\dfrac{|\sin\theta|}{\sin\theta}\cdot\cos\theta$.

**(b)** $D_\theta|\cos\theta|=\dfrac{|\cos\theta|}{\cos\theta}\cdot(-\sin\theta)$.

So

$$\boxed{\text{(a) } \frac{|\sin\theta|}{\sin\theta}\cos\theta \qquad \text{(b) } -\frac{|\cos\theta|}{\cos\theta}\sin\theta}$$

(each formula applies where the inner function is nonzero).
