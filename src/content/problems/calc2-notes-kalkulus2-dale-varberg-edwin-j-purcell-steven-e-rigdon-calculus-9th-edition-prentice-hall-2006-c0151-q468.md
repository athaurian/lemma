---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q468
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 46
question_label: '46'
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

Suppose that in a race, horse $A$ and horse $B$ begin at the same point and finish in a dead heat. Prove that their speeds were identical at some instant of the race.

## Hint

Let $s_A(t)$ and $s_B(t)$ be the positions at time $t$. The difference $D = s_A - s_B$ vanishes at the start and at the finish; apply Rolle's Theorem.

## Solution

Let $s_A(t)$ and $s_B(t)$ be the positions of the two horses at time $t$, $t \in [0,T]$. They begin together and finish together:
$$s_A(0) = s_B(0), \qquad s_A(T) = s_B(T).$$
Let $D(t) = s_A(t) - s_B(t)$. Then $D$ is continuous on $[0,T]$, differentiable on $(0,T)$, and $D(0) = D(T) = 0$. By Rolle's Theorem there is $c \in (0,T)$ with
$$D'(c) = 0, \text{ i.e. } v_A(c) = v_B(c).$$
So at some instant their speeds are identical.

$$\boxed{v_A(c) = v_B(c) \text{ for some } c \in (0,T)}$$
