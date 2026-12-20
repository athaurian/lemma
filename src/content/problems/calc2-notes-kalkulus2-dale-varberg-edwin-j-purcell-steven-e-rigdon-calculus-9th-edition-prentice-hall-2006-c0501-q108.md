---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q108"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 4
question_label: "Concepts Test 4"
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
correct_choice: "F"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

If $\lim_{n \to \infty} a_{2n} = L$ and $\lim_{n \to \infty} a_{3n} = L$, then $\lim_{n \to \infty} a_n = L$.

## Hint

The indices $2n$ and $3n$ together do not cover all large integers. Look for an index that is neither even nor a multiple of 3.

## Solution

False. Define
$$a_n = \begin{cases} 0, & \text{if } n \text{ is divisible by } 2 \text{ or by } 3, \\ 1, & \text{otherwise}. \end{cases}$$
Then $a_{2n} = 0$ for all $n$ and $a_{3n} = 0$ for all $n$, so both subsequences converge to $L = 0$. But $a_{6k} = 0$ while $a_{6k+5} = 1$ (for example $a_5 = 1$), so $a_n$ has no limit.
