---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q076"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.1"
paper_slug: "varberg-calculus-9e-ps01"
question_number: 76
question_label: "76"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Use the Fundamental Theorem of Arithmetic (Problem 75) to show that the square of any natural number greater than $1$ can be written as the product of primes in a unique way, except for the order of the factors, with each prime occurring an even number of times. For example, $(3\cdot 5)^{2} = 3\cdot 3\cdot 3\cdot 5\cdot 5$.

## Hint

If $m = p_{1}^{a_{1}}\cdots p_{r}^{a_{r}}$, then $m^{2} = p_{1}^{2a_{1}}\cdots p_{r}^{2a_{r}}$.

## Solution

Let $m > 1$ have prime factorization $m = p_{1}^{a_{1}}\cdots p_{r}^{a_{r}}$ with $a_{i} \geq 1$. Then $m^{2} = p_{1}^{2a_{1}}\cdots p_{r}^{2a_{r}}$, where every exponent $2a_{i}$ is even. Uniqueness follows from the uniqueness of the factorization of $m$: any prime factorization of $m^{2}$ has the same primes with even exponents, and halving the exponents gives a factorization of $m$, which is unique.
