---
id: "dm1-notes-mcs-mit-c0264-q008"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 8
question_label: "7.8"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 270-271 / book pp. 262-263)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $m, n$ be integers, not both zero. Define a set of integers, $L_{m,n}$, recursively as follows:

- Base cases: $m, n \in L_{m,n}$.

- Constructor cases: If $j, k \in L_{m,n}$, then

1. $-j \in L_{m,n}$,
2. $j + k \in L_{m,n}$.

Let $L$ be an abbreviation for $L_{m,n}$ in the rest of this problem.

(a) Prove by structural induction that every common divisor of $m$ and $n$ also divides every member of $L$.

(b) Prove that any integer multiple of an element of $L$ is also in $L$.

(c) Show that if $j, k \in L$ and $k \ne 0$, then $\mathrm{rem}(j, k) \in L$.

(d) Show that there is a positive integer $g \in L$ that divides every member of $L$.
Hint: The least positive integer in $L$.

(e) Conclude that $g$ from part (d) is $\gcd(m, n)$, the greatest common divisor, of $m$ and $n$.

## Hint

(a) is structural induction on $L$. (b) is induction on the multiple, using closure under $+$ and $-$ (note $0 = j + (-j) \in L$). (c) uses the Euclidean remainder $j = qk + \mathrm{rem}(j,k)$ together with (b). (d) applies well-ordering to the positive integers in $L$. (e) combines (a) and (d).

## Solution

(a) Let $d$ be a common divisor of $m$ and $n$. Structural induction on $j \in L$: the base cases $m, n$ are divisible by $d$; if $j, k$ are divisible by $d$, then $-j$ and $j + k$ are divisible by $d$.

(b) Fix $j \in L$ and prove $cj \in L$ for all $c \in \mathbb{Z}$. Since $j + (-j) = 0 \in L$ and $L$ is closed under addition, $cj \in L$ for all $c \in \mathbb{N}$ by induction on $c$. For $c < 0$, $-c > 0$ gives $(-c)j \in L$, hence $cj = -((-c)j) \in L$.

(c) By the division theorem $j = qk + \mathrm{rem}(j,k)$ with $q \in \mathbb{Z}$ and $0 \le \mathrm{rem}(j,k) < |k|$. By (b), $qk \in L$, and $qk = k + \dots + k$ or $-(k + \dots + k)$. Then $\mathrm{rem}(j,k) = j + (-qk) \in L$.

(d) $L$ contains a positive integer: one of $m, n, m + n, -m, -n, -(m+n)$ is positive since $m$ and $n$ are not both zero, and all of these lie in $L$. Let $g$ be the least positive integer in $L$ (well-ordering). For any $j \in L$, write $j = qg + \mathrm{rem}(j,g)$ with $0 \le \mathrm{rem}(j,g) < g$. By (c), $\mathrm{rem}(j,g) \in L$, so minimality of $g$ forces $\mathrm{rem}(j,g) = 0$. Hence $g$ divides every member of $L$.

(e) Since $m, n \in L$, $g$ divides both $m$ and $n$, so $g$ is a common divisor. Conversely, any common divisor $d$ of $m$ and $n$ divides every member of $L$ by (a), in particular $g$, so $d \le g$. Hence $g = \gcd(m,n)$.
