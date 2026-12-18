---
id: "dm1-notes-mcs-mit-c0713-q50"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 74
question_label: "Problem 15.74"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 738-739 / book pp. 730-731)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.74.

(a) Find a combinatorial (not algebraic) proof that

$$\sum_{i=0}^{n}\binom{n}{i} = 2^n.$$

(b) Below is a combinatorial proof of an equation. What is the equation?

Proof. Stinky Peterson owns $n$ newts, $t$ toads, and $s$ slugs. Conveniently, he lives in a dorm with $n+t+s$ other students. (The students are distinguishable, but creatures of the same variety are not distinguishable.) Stinky wants to put one creature in each neighbor's bed. Let $W$ be the set of all ways in which this can be done.

On one hand, he could first determine who gets the slugs. Then, he could decide who among his remaining neighbors has earned a toad. Therefore, $|W|$ is equal to the expression on the left.

On the other hand, Stinky could first decide which people deserve newts and slugs and then, from among those, determine who truly merits a newt. This shows that $|W|$ is equal to the expression on the right.

Since both expressions are equal to $|W|$, they must be equal to each other. $\blacksquare$

## Hint

In (a) count subsets by size versus bit strings. In (b) follow each sentence of the story to build one binomial product per side.

## Solution

(a) A subset of an $n$-element set has some size $i$, and there are $\binom{n}{i}$ subsets of size $i$. Summing over $i$ counts all subsets. But choosing a subset is the same as choosing, for each of the $n$ elements, whether it is in or out, so there are $2^n$ subsets. Hence $\sum_i \binom{n}{i} = 2^n$.

(b) The equation is

$$\boxed{\binom{n+t+s}{s}\binom{n+t}{t} = \binom{n+t+s}{n+s}\binom{n+s}{n}}.$$

Left side, following the first paragraph: choose the $s$ people who get slugs out of $n+t+s$, then choose the $t$ people who get toads out of the remaining $n+t$.

Right side, following the second paragraph: choose the $n+s$ people who get newts or slugs out of $n+t+s$, then choose the $n$ of those who get newts.

Both sides equal $|W| = \dfrac{(n+t+s)!}{n!\,t!\,s!}$, the number of ways to place the creatures.
