---
id: "dm1-slides-strong-induction-bagian-1-q01"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 1 - Strong Induction (Bagian 1)"
paper_slug: "dm1-slides-strong-induction-bagian-1"
question_number: 1
question_label: "Soal 1"
points: null
language: "id"
topics:
  - "strong-induction"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/slides/strong_induction_bagian_1.pdf (pp. 7-11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slides print no academic year, term, or point weights, so those fields are Unknown or null."
  - "The worked solution on pp. 8-11 is transcribed in ## Solution and completed with the details it leaves implicit."
---

## Problem

Tunjukkan jika $n$ adalah bilangan bulat yang lebih besar dari 1, maka $n$ dapat dituliskan dalam bentuk perkalian bilangan – bilangan prima

Untuk menyelesaikan soal ini, apakah cukup memakai induksi matematika biasa?

## Hint

Name the statement $P(n)$: $n$ is a product of one or more primes. Try the ordinary induction step first and watch it fail: when $k+1$ is composite it factors as $a b$ with both factors smaller than $k+1$, so knowing only $P(k)$ says nothing about them. Strong induction, which assumes $P(j)$ for every $2 \le j \le k$, is exactly what fixes this.

## Solution

**Does ordinary induction suffice?** Not with the naive hypothesis. In the inductive step one would assume $P(k)$ and try to prove $P(k+1)$. If $k+1$ is composite, say $k+1 = a b$ with $2 \le a \le b < k+1$, then $b$ can be strictly smaller than $k$, and $P(k)$ says nothing about $a$ or $b$. The assumption must cover every value up to $k$, which is strong induction.

**Proof by strong induction.** Let $P(n)$ be the statement: $n$ can be written as a product of one or more primes.

*Basis step.* $P(2)$ holds because $2 = 2$, a product of one prime, namely itself.

*Inductive step.* Assume $P(j)$ holds for every $2 \le j \le k$, where $k \ge 2$, and consider $k+1$. Two cases arise.

- If $k+1$ is prime, then $k+1$ is a product of one prime, namely itself, so $P(k+1)$ holds.
- If $k+1$ is composite, then $k+1 = a b$ for integers $a, b$ with $2 \le a \le b < k+1$. In particular $a \le k$ and $b \le k$, so the inductive hypothesis applies to both: $a$ and $b$ are each a product of one or more primes. Multiplying those factorizations expresses $k+1$ as a product of primes as well, so $P(k+1)$ holds.

*Conclusion.* By strong induction, $P(n)$ holds for every integer $n > 1$: every such $n$ can be written as a product of primes.
