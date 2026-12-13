---
id: dm1-notes-rosen-discrete-math-8e-c0144-q107
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 56
question_label: '56'
points: null
language: en
topics:
- sets
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q108
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q108
---

## Problem

56. Find $\bigcup_{i=1}^{\infty} A_i$ and $\bigcap_{i=1}^{\infty} A_i$ if for every positive integer $i$,

a) $A_i = \{i, i + 1, i + 2, \ldots\}$.

b) $A_i = \{0, i\}$.

c) $A_i = (0, i)$, that is, the set of real numbers $x$ with $0 < x < i$.

d) $A_i = (i, \infty)$, that is, the set of real numbers $x$ with $x > i$.

## Hint

For an infinite family: $x$ is in the union when it belongs to at least one $A_i$, and in the intersection when it belongs to every $A_i$. For each candidate $x$, test whether it survives in all $A_i$ (intersection) or appears in some $A_i$ (union).

## Solution

a) $A_i = \{i, i+1, \ldots\}$. Union: every positive integer $k$ lies in $A_1$ already, so $\bigcup_{i=1}^{\infty} A_i = \boxed{\{1, 2, 3, \ldots\}}$ (all positive integers). Intersection: no integer $k$ lies in $A_{k+1}$, so $\bigcap_{i=1}^{\infty} A_i = \boxed{\emptyset}$.

b) $A_i = \{0, i\}$. Union: $0 \in A_1$ and every positive integer $i$ lies in $A_i$, so the union is $\boxed{\{0, 1, 2, 3, \ldots\}}$ (all nonnegative integers). Intersection: only $0$ lies in every $A_i$ (a positive $k$ is missing from $A_{k+1}$), so the intersection is $\boxed{\{0\}}$.

c) $A_i = (0, i)$. Union: any $x > 0$ lies in $A_i$ for $i > x$, so the union is $\boxed{(0, \infty)}$. Intersection: for $x > 0$ choose an integer $i \le x$; then $x \notin A_i$, so no positive $x$ lies in every $A_i$: the intersection is $\boxed{\emptyset}$.

d) $A_i = (i, \infty)$. Union: $A_1 = (1, \infty)$ already contains every $A_i$ (as $i \ge 1$), so the union is $\boxed{(1, \infty)}$. Intersection: no real $x$ satisfies $x > i$ for every positive integer $i$, so the intersection is $\boxed{\emptyset}$.
