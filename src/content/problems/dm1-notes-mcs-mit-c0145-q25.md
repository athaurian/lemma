---
id: "dm1-notes-mcs-mit-c0145-q25"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 25
question_label: "5.25"
points: null
language: "en"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q25.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 176)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 5.2.2
    source: md_01/refs/mcs_mit.pdf
    page: 176

---

## Problem

**Problem 5.25.** The Fibonacci numbers are described in Section 5.2.2.

Prove, using strong induction, the following closed-form formula for the Fibonacci numbers.

$$F(n) = \frac{p^n - q^n}{\sqrt{5}}$$

where $p = \frac{1+\sqrt{5}}{2}$ and $q = \frac{1-\sqrt{5}}{2}$.

Hint: Note that $p$ and $q$ are the roots of $x^2 - x - 1 = 0$, and so $p^2 = p + 1$ and $q^2 = q + 1$.

## Hint

Use two base cases $n = 0$ and $n = 1$, then apply the Fibonacci recurrence and the identities $p^2 = p + 1$, $q^2 = q + 1$.

## Solution

Proof by strong induction. Let $P(n)$ be the formula $F(n) = \frac{p^n - q^n}{\sqrt{5}}$.

**Base cases.**

- $n = 0$: $\frac{p^0 - q^0}{\sqrt{5}} = 0 = F(0)$.
- $n = 1$: $\frac{p - q}{\sqrt{5}} = \frac{\sqrt{5}}{\sqrt{5}} = 1 = F(1)$.

**Inductive step.** Let $n \ge 1$ and assume $P(k)$ for all $0 \le k \le n$. Then

$$F(n+1) = F(n) + F(n-1) = \frac{p^n - q^n}{\sqrt{5}} + \frac{p^{n-1} - q^{n-1}}{\sqrt{5}} = \frac{p^{n-1}(p+1) - q^{n-1}(q+1)}{\sqrt{5}}.$$

Since $p + 1 = p^2$ and $q + 1 = q^2$,

$$F(n+1) = \frac{p^{n+1} - q^{n+1}}{\sqrt{5}},$$

which is $P(n+1)$.

By strong induction $P(n)$ holds for all $n \ge 0$. $\square$
