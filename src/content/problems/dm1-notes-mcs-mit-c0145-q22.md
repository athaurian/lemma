---
id: "dm1-notes-mcs-mit-c0145-q22"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 22
question_label: "5.22"
points: null
language: "en"
topics:
  - "strong-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 174-175)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: section
    label: Section 5.2.2
    source: md_01/refs/mcs_mit.pdf

---

## Problem

**Problem 5.22.** The Fibonacci numbers $F(n)$ are described in Section 5.2.2.

Indicate exactly which sentence(s) in the following bogus proof contain logical errors? Explain.

**False Claim.** Every Fibonacci number is even.

**Bogus proof.** Let all the variables $n, m, k$ mentioned below be nonnegative integer valued. Let $\text{Even}(n)$ mean that $F(n)$ is even. The proof is by strong induction with induction hypothesis $\text{Even}(n)$.

*base case:* $F(0) = 0$ is an even number, so $\text{Even}(0)$ is true.

*inductive step:* We assume may assume the strong induction hypothesis

$$\text{Even}(k) \quad \text{for } 0 \le k \le n,$$

and we must prove $\text{Even}(n+1)$.

Then by strong induction hypothesis, $\text{Even}(n)$ and $\text{Even}(n-1)$ are true, that is, $F(n)$ and $F(n-1)$ are both even. But by the definition, $F(n+1)$ equals the sum $F(n) + F(n-1)$ of two even numbers, and so it is also even. This proves $\text{Even}(n+1)$ as required.

Hence, $F(m)$ is even for all $m \in \mathbb{N}$ by the Strong Induction Principle. $\square$

## Hint

Check the inductive step at $n = 0$: which values of $k$ does the strong induction hypothesis actually cover there, and is $F(n-1)$ defined?

## Solution

The error is in the inductive step, in the sentences

> Then by strong induction hypothesis, $\text{Even}(n)$ and $\text{Even}(n-1)$ are true

and

> But by the definition, $F(n+1)$ equals the sum $F(n) + F(n-1)$ of two even numbers.

For $n = 0$ the strong induction hypothesis covers only $k = 0$, so $\text{Even}(n-1) = \text{Even}(-1)$ is not assumed, and $F(-1)$ is not defined at all. Indeed $F(n+1) = F(n) + F(n-1)$ is the defining recurrence only for $n+1 \ge 2$, that is, $n \ge 1$. So the argument fails to prove $\text{Even}(1)$, which is false since $F(1) = 1$ is odd.

The final sentence, "Hence, $F(m)$ is even for all $m \in \mathbb{N}$", is unsupported because the missing link $\text{Even}(0) \implies \text{Even}(1)$ breaks the induction chain. The formulation of the induction hypothesis as the single predicate $\text{Even}(n)$ is also sloppy: strong induction requires assuming $\text{Even}(k)$ for all $k \le n$.
