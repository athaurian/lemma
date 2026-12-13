---
id: dm1-notes-rosen-discrete-math-8e-c0144-q108
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 57
question_label: '57'
points: null
language: en
topics:
- sets
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q107
---

## Problem

57. Find $\bigcup_{i=1}^{\infty} A_i$ and $\bigcap_{i=1}^{\infty} A_i$ if for every positive integer $i$,

a) $A_i = \{-i, -i + 1, \ldots, -1, 0, 1, \ldots, i - 1, i\}$.

b) $A_i = \{-i, i\}$.

c) $A_i = [-i, i]$, that is, the set of real numbers $x$ with $-i \le x \le i$.

d) $A_i = [i, \infty)$, that is, the set of real numbers $x$ with $x \ge i$.

## Hint

Same principle as the previous exercise: an element is in the union if some $A_i$ contains it, and in the intersection only if every $A_i$ contains it. The families in (a) and (c) grow with $i$; those in (b) and (d) move away.

## Solution

a) $A_i$ = all integers between $-i$ and $i$. Union: every integer $k$ lies in $A_{|k|}$, so the union is $\boxed{\mathbb{Z}}$. Intersection: only $0$ lies in every $A_i$, so the intersection is $\boxed{\{0\}}$.

b) $A_i = \{-i, i\}$. Union: every nonzero integer $k$ lies in $A_{|k|}$, so the union is $\mathbb{Z} - \{0\} = \boxed{\{\ldots, -2, -1, 1, 2, \ldots\}}$. Intersection: $0 \notin A_1$ and no $k \ne 0$ lies in $A_i$ for $i \ne |k|$, so the intersection is $\boxed{\emptyset}$.

c) $A_i = [-i, i]$. Union: every real $x$ lies in $A_i$ for $i > |x|$, so the union is $\boxed{\mathbb{R}}$. Intersection: only $0$ satisfies $|x| \le i$ for every $i$, so the intersection is $\boxed{\{0\}}$.

d) $A_i = [i, \infty)$. Union: $A_1 = [1, \infty)$ contains every $A_i$, so the union is $\boxed{[1, \infty)}$. Intersection: no real $x$ satisfies $x \ge i$ for every positive integer $i$, so the intersection is $\boxed{\emptyset}$.
