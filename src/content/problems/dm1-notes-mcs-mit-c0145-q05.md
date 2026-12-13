---
id: "dm1-notes-mcs-mit-c0145-q05"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 5
question_label: "5.5"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q05.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 164)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.5.** Prove by induction:

$$1 + \frac{1}{4} + \frac{1}{9} + \cdots + \frac{1}{n^2} < 2 - \frac{1}{n} \qquad (5.7)$$

for all $n > 1$.

## Hint

After adding $\frac{1}{(n+1)^2}$ to both sides, it is enough to show that $\frac{1}{n} - \frac{1}{(n+1)^2} > \frac{1}{n+1}$.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is the inequality (5.7), for $n > 1$.

**Base case** ($n = 2$). The left side is $1 + \frac{1}{4} = \frac{5}{4}$ and the right side is $2 - \frac{1}{2} = \frac{3}{2}$, so $P(2)$ holds.

**Inductive step.** Assume $P(n)$ for some $n \ge 2$. Then

$$1 + \frac{1}{4} + \cdots + \frac{1}{n^2} + \frac{1}{(n+1)^2} < 2 - \frac{1}{n} + \frac{1}{(n+1)^2}.$$

It suffices to prove that $2 - \frac{1}{n} + \frac{1}{(n+1)^2} < 2 - \frac{1}{n+1}$, which is equivalent to

$$\frac{1}{n} - \frac{1}{(n+1)^2} > \frac{1}{n+1}.$$

Multiplying by $n(n+1)^2 > 0$ gives $(n+1)^2 - n > n(n+1)$, that is, $n^2 + n + 1 > n^2 + n$, which is true. Hence $P(n+1)$ holds.

By induction $P(n)$ holds for all $n > 1$. $\square$
