---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 1
question_label: "Concepts Test 1"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

If $0 \le a_n \le b_n$ for all natural numbers $n$ and $\lim_{n \to \infty} b_n$ exists, then $\lim_{n \to \infty} a_n$ exists.

## Hint

The comparison test needs the larger series to converge. Try a bounded sequence that oscillates.

## Solution

False. Take $b_n = 1$ for all $n$ and
$$a_n = \begin{cases} 1, & n \text{ even}, \\ 0, & n \text{ odd}. \end{cases}$$
Then $0 \le a_n \le b_n$ for every $n$, and $\lim_{n \to \infty} b_n = 1$ exists. But $a_n$ alternates between $0$ and $1$, so $\lim_{n \to \infty} a_n$ does not exist.
