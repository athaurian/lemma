---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q141"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 37
question_label: "Concepts Test 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

The Taylor polynomial of order $n$ based at $a$ for $f(x)$ is unique; that is, $f(x)$ has only one such polynomial.

## Hint

Two polynomials of degree at most $n$ agreeing in all derivatives up to order $n$ at $a$ would have a difference with a high-multiplicity zero.

## Solution

True. Suppose $P$ and $Q$ are both Taylor polynomials of order $n$ based at $a$. Then $P$ and $Q$ have degree at most $n$ and
$$P^{(k)}(a) = Q^{(k)}(a) = f^{(k)}(a), \qquad k = 0, 1, \ldots, n.$$
Let $D = P - Q$. Then $D$ has degree at most $n$ and $D^{(k)}(a) = 0$ for $k = 0, \ldots, n$, so $a$ is a root of $D$ of multiplicity at least $n+1$. A nonzero polynomial of degree at most $n$ cannot have such a root, so $D \equiv 0$ and $P = Q$.
