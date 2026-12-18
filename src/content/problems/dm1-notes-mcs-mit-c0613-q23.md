---
id: "dm1-notes-mcs-mit-c0613-q23"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 23
question_label: "14.23"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 654)"
has_diagram: false
---

## Problem

Suppose let $f$ and $g$ be real-valued functions.

(a) Give an example of $f, g$ such that

$$\limsup fg < \limsup f \cdot \limsup g,$$

and all the lim sup's are finite.

(b) Give an example of $f, g$ such that

$$\limsup fg > \limsup f \cdot \limsup g.$$

and all the lim sup's are finite.

## Hint

For (a), make the two functions take turns being 1 and 0 so that they never peak at the same index. For (b), allow negative values so that the product of the lim sup's can be negative while the product itself has a positive lim sup.

## Solution

(a) Let $f(n) = 1$ for even $n$ and $0$ for odd $n$, and $g(n)=0$ for even $n$ and $1$ for odd $n$. Both sequences take only the values 0 and 1, so $\limsup f = \limsup g = 1$. But $f(n)g(n)=0$ for every $n$, so $\limsup fg = 0 < 1 = \limsup f \cdot \limsup g$.

(b) Let $f(n) = -1$ for all $n$ and $g(n) = (-1)^n$. Then $\limsup f = -1$ and $\limsup g = 1$, so $\limsup f \cdot \limsup g = -1$. The product is $f(n)g(n) = (-1)^{n+1}$, whose lim sup is $1$. Thus $\limsup fg = 1 > -1 = \limsup f \cdot \limsup g$.

For nonnegative functions part (b) cannot happen, since $\limsup fg \le \limsup f \cdot \limsup g$ always holds then.
