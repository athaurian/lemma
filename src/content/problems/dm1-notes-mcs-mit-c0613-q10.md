---
id: "dm1-notes-mcs-mit-c0613-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 10
question_label: "14.10"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 649)"
has_diagram: false
---

## Problem

Let $f: \mathbb{R}^+ \to \mathbb{R}^+$ be a weakly decreasing function. Define

$$S \coloneqq \sum_{i=1}^{n} f(i)$$

and

$$I \coloneqq \int_1^n f(x)\,dx.$$

Prove that

$$I + f(n) \le S \le I + f(1).$$

(Proof by very clear picture is OK.)

## Hint

On each interval $[i, i+1]$ a decreasing function satisfies $f(i+1) \le f(x) \le f(i)$. Integrate over $[i,i+1]$ and add up over $i=1,\ldots,n-1$.

## Solution

For $x \in [i, i+1]$ we have $f(i+1) \le f(x) \le f(i)$, since $f$ is weakly decreasing. Integrating over the unit interval,

$$f(i+1) \le \int_i^{i+1} f(x)\,dx \le f(i).$$

Summing over all $i$ from $1$ to $n-1$,

$$\sum_{i=1}^{n-1} f(i+1) \le \sum_{i=1}^{n-1}\int_i^{i+1} f(x)\,dx \le \sum_{i=1}^{n-1} f(i).$$

The middle sum telescopes to $I=\int_1^n f(x)\,dx$, the left sum is $S-f(1)$, and the right sum is $S-f(n)$. The chain becomes

$$S-f(1) \le I \le S-f(n),$$

which rearranges to $I+f(n) \le S \le I+f(1)$.

Pictorially, the rectangles of heights $f(i)$ over $[i, i+1]$ all lie above the curve (for the right side of the chain) and the rectangles of heights $f(i+1)$ all lie below it (for the left side).
