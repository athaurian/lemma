---
id: "dm1-notes-mcs-mit-c0613-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 14
question_label: "14.14"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 651)"
has_diagram: false
---

## Problem

An infinite sum of nonnegative terms will converge to the same value---or diverge---no matter the order in which the terms are summed. This may not be true when there are an infinite number of both nonnegative and negative terms. An extreme example is

$$\sum_{i=0}^{\infty} (-1)^i = 1 + (-1) + 1 + (-1) + \cdots$$

because by regrouping the terms we can deduce:

$$[1 + (-1)] + [1 + (-1)] + \cdots = 0 + 0 + \cdots = 0,$$
$$1 + [(-1) + 1] + [(-1) + 1] + \cdots = 1 + 0 + 0 + \cdots = 1.$$

The problem here with this infinite sum is that the sum of the first $n$ terms oscillates between 0 and 1, so the sum does not approach any limit.

But even for convergent sums, rearranging terms can cause big changes when the sum contains positive and negative terms. To illustrate the problem, we look at the Alternating Harmonic Series:

$$1 - 1/2 + 1/3 - 1/4 + \cdots \pm \cdots.$$

A standard result of elementary calculus, [2], p.403, is that this series converges to $\ln 2$, but things change if we reorder the terms in the series.

Explain for example how to reorder terms in the Alternating Harmonic Series so that the reordered series converges to 7. Then explain how to reorder so it diverges.

## Hint

The positive terms alone sum to a divergent series, and the negative terms alone do too. Use a greedy algorithm: add positive terms until the partial sum exceeds the target, then negative terms until it drops below, and repeat. Because the individual terms shrink to zero, the partial sums are squeezed to the target.

## Solution

The positive terms of the Alternating Harmonic Series are the odd reciprocals $1, 1/3, 1/5, \ldots$, whose sum diverges (each is at least half the corresponding harmonic block), and the negative terms $-1/2, -1/4, \ldots$ also sum to a divergent series. This is exactly the hypothesis of the Riemann rearrangement theorem.

Converging to 7:

1. Take positive terms (in their original order) until the partial sum first exceeds 7.
2. Then take negative terms until the partial sum first drops below 7.
3. Then positive terms again until it exceeds 7, then negative terms until it drops below, and continue forever.

After the first overshoot the partial sum always lies between 7 and 7 plus the size of the last term added, because the next block stops as soon as the target is crossed. The terms tend to 0, so the partial sums converge to 7. The same procedure with 7 replaced by any real number $L$, in particular $L=\ln 2$, reproduces the ordinary limit.

Diverging: take positive terms until the partial sum exceeds $1$, then one negative term, then positive terms until it exceeds $2$, then one negative term, and in general positive terms until the partial sum exceeds $k$, followed by a single negative term. Each block of positive terms has sum greater than $k - (k-1) - 1/2 > 0$ beyond the previous level, so the partial sums increase without bound and the rearranged series diverges to $+\infty$. Alternating the targets $+1, -1, +2, -2, \ldots$ instead produces partial sums that oscillate with growing amplitude, another form of divergence.

The lesson is that the value of a conditionally convergent series depends on the order of summation, unlike an absolutely convergent one.
