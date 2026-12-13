---
id: "dm1-notes-mcs-mit-c0145-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 15
question_label: "5.15"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q15.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 169-170)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.15.** Prove by induction:

$$0^3 + 1^3 + 2^3 + \cdots + n^3 = \left( \frac{n(n+1)}{2} \right)^2, \quad \forall n \ge 0.$$

using the equation itself as the induction hypothesis $P(n)$.

(a) Prove the base case ($n = 0$).

(b) Now prove the inductive step.

## Hint

For (b), add $(n+1)^3$ to both sides and simplify the right side into $\left( \frac{(n+1)(n+2)}{2} \right)^2$.

## Solution

(a) For $n = 0$ both sides equal $0$: the left side is the single term $0^3 = 0$ and the right side is $\left( \frac{0 \cdot 1}{2} \right)^2 = 0$. So $P(0)$ holds.

(b) Assume $P(n)$, that is, $0^3 + 1^3 + \cdots + n^3 = \left( \frac{n(n+1)}{2} \right)^2$. Then

$$0^3 + \cdots + n^3 + (n+1)^3 = \left( \frac{n(n+1)}{2} \right)^2 + (n+1)^3 = (n+1)^2 \left( \frac{n^2}{4} + n + 1 \right)$$

$$= (n+1)^2 \cdot \frac{n^2 + 4n + 4}{4} = \left( \frac{(n+1)(n+2)}{2} \right)^2,$$

which is $P(n+1)$. By induction $P(n)$ holds for all $n \ge 0$. $\square$
