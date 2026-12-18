---
id: "dm1-notes-mcs-mit-c0264-q026"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 26
question_label: "7.26"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 287 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

One version of the the Ackermann function $A: \mathbb{N}^2 \to \mathbb{N}$ is defined recursively by the following rules:
$$
A(m, n) := 2n \quad \text{if } m = 0 \text{ or } n \le 1, \tag{A-base}
$$
$$
A(m, n) := A(m-1, A(m, n-1)) \quad \text{otherwise.} \tag{AA}
$$
Prove that if $B: \mathbb{N}^2 \to \mathbb{N}$ is a partial function that satisfies this same definition, then $B$ is total and $B = A$.

## Hint

Show by nested induction (outer induction on $m$, inner on $n$) that the rules determine exactly one value at every pair and that this value is $A(m,n)$. Any partial function satisfying the same rules must agree wherever it is defined.

## Solution

First show that the rules define a total function, by induction on $m$: for every $m$, $A(m,n)$ is defined and unique for all $n$.

Base $m = 0$: the base rule gives $A(0,n) = 2n$ for every $n$.

Inductive step: assume the values $A(m-1, \cdot)$ are defined and unique for all arguments. Prove by induction on $n$ that $A(m,n)$ is defined and unique. For $n \le 1$ the base rule gives $A(m,n) = 2n$. For $n \ge 2$, the rule (AA) gives $A(m,n) = A(m-1, A(m,n-1))$: by the inner induction hypothesis $A(m,n-1)$ is defined, and by the outer induction hypothesis $A(m-1,k)$ is defined for every $k$, in particular for $k = A(m,n-1)$. Uniqueness follows because the right-hand side is determined by already unique values.

Now let $B$ be a partial function satisfying the same rules. Prove $B(m,n) = A(m,n)$ for all $(m,n)$ by the same nested induction. Whenever $B(m,n)$ is defined, its value is forced by the rules to equal the uniquely determined $A(m,n)$: the base case is immediate, and in the (AA) case, $B(m,n) = B(m-1, B(m,n-1)) = A(m-1, A(m,n-1)) = A(m,n)$ using the induction hypotheses. Since $A(m,n)$ is defined everywhere and agrees with $B$ wherever $B$ is defined, the rules force $B$ to be total and equal to $A$.
