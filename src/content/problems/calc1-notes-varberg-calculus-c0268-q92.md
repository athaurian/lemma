---
id: calc1-notes-varberg-calculus-c0268-q92
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 26
question_label: '26'
language: en
topics:
- definite-integrals
- integral-applications
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q92.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)
duplicate_of: calc1-notes-varberg-calculus-c0268-q91
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q91
---

## Problem

The velocity function for an object is given. Assuming that the object is at the origin at time $t = 0$, find the position at time $t = 4$.

$$v(t) = \begin{cases} \sqrt{4-t^2} & \text{if } 0 \le t \le 2\\ 0 & \text{if } 2 < t \le 4\end{cases}$$

## Hint

The first piece is a quarter circle of radius $2$.

## Solution

$$s(4) = \int_0^2 \sqrt{4-t^2}\,dt + 0 = \frac14\pi(2)^2 = \boxed{\pi}.$$
