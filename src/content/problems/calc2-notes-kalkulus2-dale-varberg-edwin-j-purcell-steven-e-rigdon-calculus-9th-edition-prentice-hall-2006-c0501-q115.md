---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q115"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 11
question_label: "Concepts Test 11"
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

If $0 < a_{n+1} < a_n$ for all natural numbers $n$, and if $\lim_{n \to \infty} a_n = 0$, then $\sum_{n=1}^{\infty}(-1)^{n+1}a_n$ converges and has sum $S$ satisfying $0 < S < a_1$.

## Hint

Apply the alternating series test, then locate $S$ between the first two partial sums.

## Solution

True. The sequence $a_n$ is positive, decreasing, and tends to $0$, so the alternating series test shows that the series converges to some $S$.

For the bounds, let $S_n$ be the $n$th partial sum. The odd partial sums decrease to $S$ and the even partial sums increase to $S$, with $S_{2k+1} > S > S_{2k}$ for all $k$. In particular,
$$a_1 = S_1 > S > S_2 = a_1 - a_2 > 0,$$
using $a_1 > a_2 > 0$. Hence $0 < S < a_1$.
