---
id: "dm1-notes-mcs-mit-c0613-q16"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 16
question_label: "14.16"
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
  - "md_01/refs/mcs_mit.pdf (p. 652)"
has_diagram: false
---

## Problem

Prove that the Alternating Harmonic Series

$$1 - 1/2 + 1/3 - 1/4 + \cdots \pm \cdots$$

converges.

## Hint

Look at the even partial sums and the odd partial sums separately. The even ones increase and the odd ones decrease, and they interlace.

## Solution

Let $S_n = \sum_{k=1}^{n} (-1)^{k+1}/k$. Consider the even partial sums

$$S_{2m} = \left(1-\frac12\right) + \left(\frac13-\frac14\right) + \cdots + \left(\frac{1}{2m-1}-\frac{1}{2m}\right).$$

Each bracket is positive, so $S_{2m}$ increases with $m$. Grouping instead as $1 - \left(\frac12-\frac13\right) - \cdots - \left(\frac{1}{2m-2}-\frac{1}{2m-1}\right) - \frac{1}{2m}$ shows $S_{2m} < 1$. An increasing sequence bounded above converges, say $S_{2m} \to L$.

The odd partial sums are $S_{2m+1} = S_{2m} + \frac{1}{2m+1}$, and $\frac{1}{2m+1} \to 0$, so $S_{2m+1} \to L$ as well. Every partial sum is one of these two forms, so $S_n \to L$ and the series converges. (Its value is $\ln 2$, though convergence does not require identifying it.)
