---
id: "dm1-notes-mcs-mit-c0613-q34"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 34
question_label: "14.34"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 658-659)"
has_diagram: false
---

## Problem

**False Claim.**

$$
2^n = O(1). \tag{14.35}
$$

Explain why the claim is false. Then identify and explain the mistake in the following bogus proof.

**Bogus proof.** The proof is by induction on $n$ where the induction hypothesis $P(n)$ is the assertion (14.35).

- base case: $P(0)$ holds trivially.
- inductive step: We may assume $P(n)$, so there is a constant $c > 0$ such that $2^n \le c \cdot 1$. Therefore,
  $$2^{n+1} = 2\cdot 2^n \le (2c)\cdot 1,$$
  which implies that $2^{n+1} = O(1)$. That is, $P(n+1)$ holds, which completes the proof of the inductive step.

We conclude by induction that $2^n = O(1)$ for all $n$. That is, the exponential function is bounded by a constant. $\square$

## Hint

Recall the definition of $f = O(g)$: there must exist a single constant $c$ and a threshold $n_0$ that work for all $n \ge n_0$. Watch how $c$ changes in the inductive step.

## Solution

The claim is false. For any constant $c > 0$ there is an $n$ with $2^n > c$, since $2^n \to \infty$. Equivalently $\lim_{n\to\infty} 2^n/1 = \infty$, not a finite value.

The mistake in the bogus proof is in the inductive step. The constant $c$ that witnesses $P(n)$ depends on $n$ (it must satisfy $c \ge 2^n$), but the definition of $O(1)$ requires one constant $c$ and one threshold $n_0$ that work simultaneously for all $n \ge n_0$. The proof shows only that from a bound with constant $c$ for $n$ one obtains a bound with constant $2c$ for $n+1$. Iterating this produces a bound $2^n \le 2^n \cdot 1$, whose constant grows with $n$ and is not a fixed constant. Induction is legitimate for the truth of each $P(n)$ (each individual $2^n$ is indeed $O(1)$ as a constant function of $n$), but it cannot produce a uniform constant for all $n$, which is what the statement $2^n = O(1)$ requires. In short, $O$ statements are about a fixed pair $(c, n_0)$, and the induction changes $c$ at every step.
