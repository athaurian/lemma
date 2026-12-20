---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q082"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.1"
paper_slug: "varberg-calculus-9e-ps01"
question_number: 82
question_label: "82"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

A number $b$ is called an **upper bound** for a set $S$ of numbers if $x \leq b$ for all $x$ in $S$. For example $5$, $6.5$, and $13$ are upper bounds for the set $S = \{1, 2, 3, 4, 5\}$. The number $5$ is the **least upper bound** for $S$ (the smallest of all upper bounds). Similarly, $1.6$, $2$, and $2.5$ are upper bounds for the infinite set $T = \{1.4, 1.49, 1.499, 1.4999, \ldots\}$, whereas $1.5$ is its least upper bound. Find the least upper bound of each of the following sets.

(a) $S = \{-10, -8, -6, -4, -2\}$

(b) $S = \{-2, -2.1, -2.11, -2.111, -2.1111, \ldots\}$

(c) $S = \{2.4, 2.44, 2.444, 2.4444, \ldots\}$

(d) $S = \{1-\frac{1}{2}, 1-\frac{1}{3}, 1-\frac{1}{4}, 1-\frac{1}{5}, \ldots\}$

(e) $S = \{x : x = (-1)^{n}+1/n, n\ \text{a positive integer}\}$

(f) $S = \{x : x^{2} < 2, x\ \text{a rational number}\}$

## Hint

For a finite set the least upper bound is the maximum. For increasing sequences it is the limit. For (f), every rational below $\sqrt{2}$ is allowed, and $\sqrt{2}$ is the smallest real upper bound.

## Solution

(a) The largest element is $-2$, so the least upper bound is $\boxed{-2}$.

(b) The sequence decreases from $-2$ toward $-2.111\ldots = -\frac{19}{9}$, but $-2$ is already an element, so the least upper bound is $\boxed{-2}$.

(c) The sequence increases toward $2.4\overline{4} = 2+\frac{4}{9} = \boxed{\frac{22}{9}}$.

(d) $1-\frac{1}{n} \to 1$ from below, so the least upper bound is $\boxed{1}$.

(e) For even $n$, $x = 1+\frac{1}{n} \leq \frac{3}{2}$ (equality at $n = 2$), and the odd terms are at most $0$. Hence the least upper bound is $\boxed{\frac{3}{2}}$.

(f) Every rational $x$ with $x^{2} < 2$ satisfies $x < \sqrt{2}$, and rationals arbitrarily close to $\sqrt{2}$ are in the set, so the least upper bound is $\boxed{\sqrt{2}}$.
