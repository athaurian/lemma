---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q469
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 47
question_label: '47'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

In Problem 46, suppose that the two horses crossed the finish line together at the same speed. Show that they had the same acceleration at some instant.

## Hint

Let $w(t) = v_A(t) - v_B(t)$. Problem 46 gives a $c_1$ with $w(c_1) = 0$, and the hypothesis at the finish gives $w(T) = 0$. Apply Rolle to $w$.

## Solution

Let $v_A, v_B$ be the velocities and $w(t) = v_A(t) - v_B(t)$, which is differentiable (accelerations exist).

- By Problem 46, there is $c_1 \in (0,T)$ with $w(c_1) = 0$ (equal speeds at some instant).
- By the hypothesis, at the finish $v_A(T) = v_B(T)$, i.e. $w(T) = 0$.

$w$ is continuous on $[c_1, T]$ and differentiable on $(c_1, T)$, with equal values at the endpoints. Rolle's Theorem gives $c \in (c_1,T)$ with
$$w'(c) = 0, \text{ i.e. } a_A(c) = a_B(c).$$
So the two horses had the same acceleration at some instant.

$$\boxed{a_A(c) = a_B(c) \text{ for some } c}$$
