---
id: "dm1-notes-mcs-mit-c0145-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 31
question_label: "5.31"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q31.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 179)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.31.** Use strong induction to prove that $n \le 3^{n/3}$ for every integer $n \ge 0$.

## Hint

For $n \ge 5$ write $n = (n-3) + 3$ and use the induction hypothesis on $n-3$, together with $3 \le 2 \cdot 3^{(n-3)/3}$.

## Solution

Proof by strong induction. Let $P(n)$ be the inequality $n \le 3^{n/3}$.

**Base cases** ($n = 0, 1, 2, 3, 4$). Directly:

- $0 \le 1 = 3^0$
- $1 \le 3^{1/3} \approx 1.442$
- $2 \le 3^{2/3} \approx 2.080$
- $3 \le 3 = 3^{3/3}$
- $4 \le 3^{4/3} \approx 4.327$

**Inductive step.** Let $n \ge 5$ and assume $P(k)$ for all $0 \le k < n$. Then $n - 3 \ge 2$ and, by the induction hypothesis, $n - 3 \le 3^{(n-3)/3}$. Hence

$$n = (n-3) + 3 \le 3^{(n-3)/3} + 3.$$

For $n \ge 5$ we have $3^{(n-3)/3} \ge 3^{2/3} \approx 2.08$, so $3 \le 2 \cdot 3^{(n-3)/3}$ and therefore

$$3^{(n-3)/3} + 3 \le 3 \cdot 3^{(n-3)/3} = 3^{n/3}.$$

So $P(n)$ holds. By strong induction $P(n)$ holds for all $n \ge 0$. $\square$
