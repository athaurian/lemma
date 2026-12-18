---
id: "dm1-notes-mcs-mit-c0264-q015"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 15
question_label: "7.15"
points: null
language: "en"
topics:
  - "sets"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 275 / book p. 267)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

This problem is about binary strings $s \in \{0,1\}^{*}$.

Let's call a recursive definition of a set of strings cat-OK when all its constructors are defined as concatenations of strings.$^{10}$

For example, the set, One1, of strings with exactly one 1 has the cat-OK definition:

Base case: The length-one string 1 is in One1.

Constructor case: If $s$ is in One1, then so is $0s$ and $s0$.

(a) Give a cat-OK definition of the set $E$ of even length strings consisting solely of 0's.

(b) Let $\mathrm{rev}(s)$ be the reversal of the string $s$. For example, $\mathrm{rev}(001) = 100$. A palindrome is a string $s$ such that $s = \mathrm{rev}(s)$. For example, 11011 and 010010 are palindromes.
Give a cat-OK definition of the palindromes.

(c) Give a cat-OK definition of the set $P$ of strings consisting solely of 0's whose length is a power of two.

$^{10}$ The concatenation of two strings $x$ and $y$, written $xy$, is the string obtained by appending $x$ to the left end of $y$. For example, the concatenation of 01 and 101 is 01101.

## Hint

Every constructor must be a concatenation of already-defined strings, so think of each rule as "if $s$ is in the set, then $u s v$ is in the set" for fixed strings $u, v$. For (b) use that a palindrome is determined by its outer characters. For (c) doubling the length of a power of two keeps it a power of two.

## Solution

(a) Base case: $\lambda \in E$. Constructor case: if $s \in E$, then $00s \in E$.
(This gives exactly $0^{2k}$ for $k \ge 0$; the constructor is the concatenation of the string $00$ with $s$.)

(b) Base cases: $\lambda$, $0$, $1$ are palindromes. Constructor case: if $s$ is a palindrome, then $0s0$ and $1s1$ are palindromes.
(The constructors are concatenations with the one-character strings $0$ and $1$. This generates exactly the palindromes: a palindrome of length at least two begins and ends with the same character, and removing that pair leaves a palindrome.)

(c) Base case: $0 \in P$. Constructor case: if $s \in P$, then $ss \in P$.
(If $|s| = 2^k$ then $|ss| = 2^{k+1}$, and every $0^{2^k}$ with $k \ge 1$ is $ss$ for $s = 0^{2^{k-1}}$.)
