---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q106"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 2
question_label: "Concepts Test 2"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

For every positive integer $n$, $n! \le n^n \le (2n-1)!$.

## Hint

Compare each factorial with a product of $n$ equal factors.

## Solution

True. For the left inequality,
$$n! = 1\cdot 2\cdots n \le \underbrace{n\cdot n\cdots n}_{n \text{ factors}} = n^n.$$
For the right inequality, keep only the $n$ largest factors of $(2n-1)! = 1\cdot 2\cdots(2n-1)$:
$$(2n-1)! \ge n(n+1)\cdots(2n-1) \ge \underbrace{n\cdot n\cdots n}_{n \text{ factors}} = n^n.$$
Both inequalities hold for every positive integer $n$ (for $n = 1$ all three quantities equal $1$).
