---
id: "dm1-notes-mcs-mit-c0145-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 8
question_label: "5.8"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q08.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 165)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 5.2.2
    source: md_01/refs/mcs_mit.pdf
    page: 165

---

## Problem

**Problem 5.8.** The Fibonacci numbers $F(n)$ are described in Section 5.2.2.

Prove by induction that for all $n \ge 1$,

$$F(n-1) \cdot F(n+1) - F(n)^2 = (-1)^n. \qquad (5.8)$$

## Hint

In the inductive step write $F(n+2) = F(n+1) + F(n)$ and $F(n+1) = F(n) + F(n-1)$, then factor.

## Solution

Proof by induction. The induction hypothesis $P(n)$ is equation (5.8).

**Base case** ($n = 1$). $F(0) \cdot F(2) - F(1)^2 = 0 \cdot 1 - 1 = -1 = (-1)^1$.

**Inductive step.** Assume $P(n)$ for some $n \ge 1$. Using $F(n+2) = F(n+1) + F(n)$,

$$F(n) \cdot F(n+2) - F(n+1)^2 = F(n)\bigl(F(n+1) + F(n)\bigr) - F(n+1)^2 = F(n)F(n+1) + F(n)^2 - F(n+1)^2.$$

Factor the first and third terms, using $F(n+1) - F(n) = F(n-1)$:

$$F(n)F(n+1) - F(n+1)^2 + F(n)^2 = -F(n+1)\bigl(F(n+1) - F(n)\bigr) + F(n)^2 = -F(n+1)F(n-1) + F(n)^2.$$

By $P(n)$, $F(n-1)F(n+1) - F(n)^2 = (-1)^n$, so the last expression equals $-(-1)^n = (-1)^{n+1}$. This is $P(n+1)$.

By induction $P(n)$ holds for all $n \ge 1$. $\square$
