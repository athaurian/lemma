---
id: "dm1-notes-mcs-mit-c0145-q26"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 26
question_label: "5.26"
points: null
language: "en"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 176-177)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Problem 5.26.** A sequence of numbers is weakly decreasing when each number in the sequence is $\ge$ the numbers after it. (This implies that a sequence of just one number is weakly decreasing.)

Here's a bogus proof of a very important true fact, every integer greater than 1 is a product of a unique weakly decreasing sequence of primes, a pusp, for short.

Explain what's bogus about the proof.

**Lemma.** Every integer greater than 1 is a pusp.

For example, $252 = 7 \cdot 3 \cdot 3 \cdot 2 \cdot 2$, and no other weakly decreasing sequence of primes will have a product equal to 252.

**Bogus proof.** We will prove the lemma by strong induction, letting the induction hypothesis $P(n)$ be

$$n \text{ is a pusp.}$$

So the lemma will follow if we prove that $P(n)$ holds for all $n \ge 2$.

Base Case ($n = 2$): $P(2)$ is true because 2 is prime, and so it is a length one product of primes, and this is obviously the only sequence of primes whose product can equal 2.

Inductive step: Suppose that $n \ge 2$ and that $i$ is a pusp for every integer $i$ where $2 \le i < n+1$. We must show that $P(n+1)$ holds, namely, that $n+1$ is also a pusp. We argue by cases:

If $n+1$ is itself prime, then it is the product of a length one sequence consisting of itself. This sequence is unique, since by definition of prime, $n+1$ has no other prime factors. So $n+1$ is a pusp, that is $P(n+1)$ holds in this case.

Otherwise, $n+1$ is not prime, which by definition means $n+1 = km$ for some integers $k, m$ such that $2 \le k, m < n+1$. Now by the strong induction hypothesis, we know that $k$ and $m$ are pusps. It follows that by merging the unique prime sequences for $k$ and $m$, in sorted order, we get a unique weakly decreasing sequence of primes whose product equals $n+1$. So $n+1$ is a pusp, in this case as well.

So $P(n+1)$ holds in any case, which completes the proof by strong induction that $P(n)$ holds for all $n \ge 2$. $\square$

## Hint

Existence is fine: merging and sorting gives a weakly decreasing prime sequence for $n+1$. Ask what would be needed to prove that no other weakly decreasing sequence has the same product.

## Solution

The bogus step is the claim of uniqueness:

> It follows that by merging the unique prime sequences for $k$ and $m$, in sorted order, we get a unique weakly decreasing sequence of primes whose product equals $n+1$.

What the argument actually shows is that, for the particular factorization $n+1 = km$ chosen, merging the pusps of $k$ and $m$ produces a weakly decreasing prime sequence with product $n+1$. It does not show that this sequence is the only one. To prove uniqueness one must take an arbitrary weakly decreasing prime sequence with product $n+1$, show that its first prime divides $n+1$, and split the sequence between $k$ and $m$. That argument needs Euclid's lemma, a prime dividing a product divides one of the factors, which is equivalent to the unique factorization of integers into primes. The proof silently assumes that uniqueness, so it is circular: it establishes existence but not uniqueness.

(Existence alone is exactly the earlier theorem that every integer greater than 1 is a product of primes.)
