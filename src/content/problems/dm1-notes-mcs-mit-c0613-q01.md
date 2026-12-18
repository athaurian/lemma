---
id: "dm1-notes-mcs-mit-c0613-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 1
question_label: "14.1"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q01.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 644)"
has_diagram: false
---

## Problem

We begin with two large glasses. The first glass contains a pint of water, and the second contains a pint of wine. We pour 1/3 of a pint from the first glass into the second, stir up the wine/water mixture in the second glass, and then pour 1/3 of a pint of the mix back into the first glass and repeat this pouring back-and-forth process a total of $n$ times.

(a) Describe a closed-form formula for the amount of wine in the first glass after $n$ back-and-forth pourings.

(b) What is the limit of the amount of wine in each glass as $n$ approaches infinity?

## Hint

Track only the amount $w_n$ of wine in the first glass. Each glass always contains exactly one pint, so the first glass contains $w_n$ wine and $1-w_n$ water. Work out one round of pouring symbolically to obtain a recurrence for $w_n$, then solve it as a linear recurrence with a fixed point.

## Solution

Let $w_n$ denote the wine in the first glass (in pints) after $n$ rounds, with $w_0=0$. Every glass keeps total volume one pint after each round, so the first glass contains $w_n$ wine and $1-w_n$ water, while the second contains $1-w_n$ wine and $w_n$ water.

One round: pouring $\frac13$ pint out of the first glass removes $\frac{w_n}{3}$ wine, leaving $\frac{2w_n}{3}$ wine in the first glass (and the glass two-thirds full). The second glass then contains $1-w_n+\frac{w_n}{3}=1-\frac{2w_n}{3}$ wine in $\frac43$ pints, a wine fraction of $\frac{3-2w_n}{4}$. Pouring $\frac13$ pint of the mixed contents back adds $\frac13\cdot\frac{3-2w_n}{4}=\frac{3-2w_n}{12}$ wine to the first glass. Multiplying out,

$$w_{n+1}=\frac{2w_n}{3}+\frac{3-2w_n}{12}=\frac{w_n}{2}+\frac14.$$

The fixed point is $w^*=\frac12$. Subtracting, $w_{n+1}-\frac12=\frac12\left(w_n-\frac12\right)$, so

$$w_n-\frac12=\left(\frac12\right)^n\left(w_0-\frac12\right)=-\left(\frac12\right)^{n+1},\qquad w_n=\frac12-\frac{1}{2^{n+1}}=\frac{1-2^{-n}}{2}.$$

(a) The amount of wine in the first glass after $n$ rounds is $\boxed{\dfrac{1-2^{-n}}{2}}$ pints.

(b) As $n\to\infty$, $w_n\to\boxed{\frac12}$. Since each glass contains one pint total, each glass converges to $\frac12$ pint of wine and $\frac12$ pint of water, and the mixture becomes uniform in the limit.

## Rubric Notes

Not an MCQ, so no key. The recurrence $w_{n+1}=w_n/2+1/4$ and its solution are checked numerically in the verification script for $n\le 50$.
