---
id: "dm1-notes-mcs-mit-c0613-q20"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 20
question_label: "14.20"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "$n^2 \\sim n^2 + n$"
  - key: "2"
    text: "$3^n = O(2^n)$"
  - key: "3"
    text: "$n^{\\sin(n\\pi/2)+1} = o(n^2)$"
  - key: "4"
    text: "$n = \\Theta\\left(\\frac{3n^3}{(n+1)(n-1)}\\right)$"
correct_choice:
  - "1"
  - "4"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 653)"
has_diagram: false
---

## Problem

Circle each of the true statements below. Explanations are not required, but partial credit for wrong answers will not be given without them.

- $n^2 \sim n^2 + n$
- $3^n = O\left(2^n\right)$
- $n^{\sin(n\pi/2)+1} = o\left(n^2\right)$
- $n = \Theta\left(\dfrac{3n^3}{(n+1)(n-1)}\right)$

## Hint

For each statement form the ratio of the two sides. The asymptotic relation $\sim$ means the ratio converges to 1, $O$ means the ratio is bounded, and $o$ means it converges to 0. Watch for oscillating exponents.

## Solution

1 is true: $\dfrac{n^2+n}{n^2}=1+\dfrac1n \to 1$.

2 is false: $\dfrac{3^n}{2^n}=\left(\dfrac32\right)^n \to \infty$, so $3^n$ is not $O(2^n)$.

3 is false: $\sin(n\pi/2)$ equals $1$ whenever $n \equiv 1 \pmod 4$, and then $n^{\sin(n\pi/2)+1} = n^2$, whose ratio to $n^2$ is $1$, not $0$. The relation $=o$ fails.

4 is true: $\dfrac{3n^3}{(n+1)(n-1)}=\dfrac{3n^3}{n^2-1}=3n\cdot\dfrac{n^2}{n^2-1} \sim 3n$, which is $\Theta(n)$.

So statements 1 and 4 are true.
