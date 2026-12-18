---
id: "dm1-notes-mcs-mit-c0713-q46"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 70
question_label: "Problem 15.70"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 737 / book p. 729)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.70.

(a) Give a combinatorial proof of the following identity by letting $S$ be the set of all length-$n$ sequences of letters $a$, $b$ and a single $c$ and counting $|S|$ in two different ways.

$$
n\,2^{n-1} = \sum_{k=1}^{n} k\binom{n}{k} \tag{15.27}
$$

(b) Now prove (15.27) algebraically by applying the Binomial Theorem to $(1+x)^n$ and taking derivatives.

## Hint

In (a), a sequence with one $c$ is determined by the position of $c$ together with a subset of the other positions (those holding $b$). In (b) differentiate and set $x=1$.

## Solution

(a) Let $S$ be the set of length-$n$ words with exactly one $c$ and $a$ or $b$ elsewhere. Directly, there are $n$ choices for the position of $c$ and $2^{n-1}$ choices of $a/b$ for the rest, so $|S| = n\,2^{n-1}$.

Alternatively, pair each word with the set $A$ of positions holding $c$ or $b$. If $|A| = k$, then $A$ is any $k$-element subset ($\binom{n}{k}$ choices) and the position of $c$ is any element of $A$ ($k$ choices), after which every other position of $A$ holds $b$ and positions outside $A$ hold $a$. So the same set has size $\sum_{k=1}^n k\binom{n}{k}$, proving (15.27).

(b) The Binomial Theorem gives

$$
(1+x)^n = \sum_{k=0}^{n}\binom{n}{k}x^k.
$$

Differentiating both sides,

$$
n(1+x)^{n-1} = \sum_{k=1}^{n} k\binom{n}{k}x^{k-1}.
$$

Setting $x=1$ gives $n\,2^{n-1} = \sum_{k=1}^n k\binom{n}{k}$.
