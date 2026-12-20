---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q146"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 42
question_label: "Concepts Test 42"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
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

Taylor's Formula with Remainder contains the Mean Value Theorem for Derivatives as a special case.

## Hint

What does Taylor's formula with $n = 0$ say?

## Solution

True. Taylor's formula with remainder of order $n$ states that
$$f(x) = f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots + \frac{f^{(n)}(a)}{n!}(x-a)^n + R_n(x),$$
with $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}$ for some $\xi$ between $a$ and $x$.

Taking $n = 0$ gives
$$f(x) = f(a) + f'(\xi)(x-a),$$
which is exactly the Mean Value Theorem for Derivatives (for $f$ continuous on $[a,x]$ and differentiable on $(a,x)$).
