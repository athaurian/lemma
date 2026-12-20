---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q473
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 51
question_label: '51'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q473.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

John traveled 112 miles in 2 hours and claimed that he never exceeded 55 miles per hour. Use the Mean Value Theorem to disprove John's claim. Hint: Let $f(t)$ be the distance traveled in time $t$.

## Hint

The average speed over $[0,2]$ is $112/2$; by the MVT it is attained as an instantaneous speed at some moment.

## Solution

Let $f(t)$ be the distance traveled after $t$ hours, $f(0) = 0$, $f(2) = 112$. By the Mean Value Theorem there is $c \in (0,2)$ with
$$f'(c) = \frac{f(2) - f(0)}{2 - 0} = \frac{112}{2} = 56 \text{ miles per hour}.$$
So at some instant John's speed was $56$ mph, which exceeds his claimed limit of $55$ mph. His claim is false.

$$\boxed{f'(c) = 56 > 55 \text{ for some } c \in (0,2)}$$
