---
id: "dm1-notes-mcs-mit-c0145-q19"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 19
question_label: "5.19"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q19.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 172)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.19.** Prove by induction that

$$1 \cdot 2 + 2 \cdot 3 + 3 \cdot 4 + \cdots + n(n+1) = \frac{n(n+1)(n+2)}{3} \qquad (5.19)$$

for all integers $n \ge 1$.

## Hint

Add $(n+1)(n+2)$ to both sides and factor $(n+1)(n+2)$.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is equation (5.19).

**Base case** ($n = 1$). $1 \cdot 2 = 2$ and $\frac{1 \cdot 2 \cdot 3}{3} = 2$.

**Inductive step.** Assume $P(n)$. Then

$$1 \cdot 2 + \cdots + n(n+1) + (n+1)(n+2) = \frac{n(n+1)(n+2)}{3} + (n+1)(n+2)$$

$$= (n+1)(n+2) \left( \frac{n}{3} + 1 \right) = \frac{(n+1)(n+2)(n+3)}{3},$$

which is $P(n+1)$.

By induction $P(n)$ holds for all $n \ge 1$. $\square$
