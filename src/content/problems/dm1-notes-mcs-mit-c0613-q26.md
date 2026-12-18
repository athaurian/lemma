---
id: "dm1-notes-mcs-mit-c0613-q26"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 26
question_label: "14.26"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 655-656)"
has_diagram: false
---

## Problem

Arrange the following functions in a sequence $f_1$, $f_2$, ... $f_{24}$ so that $f_i = O(f_{i+1})$. Additionally, if $f_i = \Theta(f_{i+1})$, indicate that too:

| No. | Function | No. | Function |
| --- | --- | --- | --- |
| 1 | $n\log n$ | 13 | $2^{n+1}$ |
| 2 | $2^{100}n$ | 14 | $2n$ |
| 3 | $n^{-1}$ | 15 | $3n$ |
| 4 | $n^{-1/2}$ | 16 | $\log(n!)$ |
| 5 | $(\log n)/n$ | 17 | $\log_2 n$ |
| 6 | $64^n$ | 18 | $\log_{10} n$ |
| 7 | $n!$ | 19 | $2.1^{\sqrt n}$ |
| 8 | $2^{2^{100}}$ | 20 | $2^{2n}$ |
| 9 | $2^{2^n}$ | 21 | $4^n$ |
| 10 | $2^n$ | 22 | $n^{64}$ |
| 11 | $3^n$ | 23 | $n^{65}$ |
| 12 | $n2^n$ | 24 | $n^n$ |

## Hint

Group the functions by growth class first (vanishing, constant, logarithmic, linear, $n\log n$, polynomial, exponential, factorial-like), then order the groups and break ties inside each group.

## Solution

One valid increasing order is

$$\boxed{n^{-1},\ \frac{\log n}{n},\ n^{-1/2},\ 2^{2^{100}},\ \log_{10} n,\ \log_2 n,\ 2.1^{\sqrt n},\ 2n,\ 3n,\ 2^{100}n,\ n\log n,\ \log(n!),\ n^{64},\ n^{65},\ 2^n,\ 2^{n+1},\ 3^n,\ 2^{2n},\ 4^n,\ n2^n,\ 64^n,\ n!,\ n^n,\ 2^{2^n}}.$$

Theta-equal neighbours (mark them as $\Theta$):

- $2n$, $3n$, $2^{100}n$ (all $\Theta(n)$)
- $n\log n$ and $\log(n!)$ ($\log(n!) \sim n\log n$)
- $2^n$ and $2^{n+1}$
- $2^{2n}$ and $4^n$ (equal functions, since $4^n = 2^{2n}$)
- $\log_{10} n$ and $\log_2 n$ (they differ by the constant factor $\log_2 10$)

Why the order is right. $n^{-1} = o((\log n)/n)$ because $1/\log n \to 0$, and $(\log n)/n = o(n^{-1/2})$ because $\log n/\sqrt n \to 0$. Every function that goes to zero is below the constant $2^{2^{100}}$. Then $\log_{10} n = \Theta(\log_2 n)$ grows slower than $2.1^{\sqrt n}$, which grows slower than any positive power of $n$, and $2n = \Theta(3n) = \Theta(2^{100}n)$. Next $n\log n = \Theta(\log n!)$, which is below $n^{64} < n^{65}$, and these powers are below every exponential. Among exponentials $2^n < 3^n < 4^n = 2^{2n} < n2^n < 64^n = 2^{6n}$ (the factor $n$ is beaten by $2^{5n}$). Finally $64^n < n! < n^n < 2^{2^n}$ because $n!/64^n \approx (n/(64e))^n \to \infty$, $n!/n^n \sim e^{-n}\sqrt{2\pi n}\to 0$, and $2^{2^n}$ dominates everything.
