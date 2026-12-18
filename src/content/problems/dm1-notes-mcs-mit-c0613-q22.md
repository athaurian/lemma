---
id: "dm1-notes-mcs-mit-c0613-q22"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 22
question_label: "14.22"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q22.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 654)"
has_diagram: false
---

## Problem

The quantity

$$\frac{(2n)!}{2^{2n}(n!)^2}$$

will come up later in the course (it is the probability that in $2^{2n}$ flips of a fair coin, exactly $n$ will be Heads). Show that it is asymptotically equal to $\dfrac{1}{\sqrt{\pi n}}$.

## Hint

Apply Stirling's formula $(2n)! \sim \sqrt{4\pi n}\,(2n/e)^{2n}$ and $n! \sim \sqrt{2\pi n}\,(n/e)^n$, then simplify.

## Solution

By Stirling's formula,

$$(2n)! \sim \sqrt{4\pi n}\left(\frac{2n}{e}\right)^{2n}, \qquad n! \sim \sqrt{2\pi n}\left(\frac{n}{e}\right)^n.$$

Substituting,

$$\frac{(2n)!}{2^{2n}(n!)^2} \sim \frac{\sqrt{4\pi n}\, (2n)^{2n} e^{-2n}}{2^{2n} \cdot 2\pi n \cdot n^{2n} e^{-2n}} = \frac{\sqrt{4\pi n}}{2\pi n} \cdot \frac{(2n)^{2n}}{2^{2n} n^{2n}}.$$

Since $(2n)^{2n} = 2^{2n} n^{2n}$, the last factor is 1, and

$$\frac{\sqrt{4\pi n}}{2\pi n} = \frac{2\sqrt{\pi n}}{2\pi n} = \frac{1}{\sqrt{\pi n}}.$$

So the ratio of the two sides converges to 1, that is, the quantity is asymptotically equal to $\boxed{1/\sqrt{\pi n}}$.
