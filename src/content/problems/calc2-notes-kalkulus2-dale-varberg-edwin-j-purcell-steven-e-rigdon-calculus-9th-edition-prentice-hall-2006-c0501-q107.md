---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 3
question_label: "Concepts Test 3"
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

If $\lim_{n \to \infty} a_n = L$, then $\lim_{n \to \infty} a_{3n+4} = L$.

## Hint

The indices $3n+4$ form a subsequence of the indices $n$.

## Solution

True. The sequence $a_{3n+4}$ is a subsequence of $a_n$, since $3n+4$ is strictly increasing. Every subsequence of a convergent sequence converges to the same limit: given $\varepsilon > 0$, choose $N$ with $|a_m - L| < \varepsilon$ for all $m \ge N$. Then for $n$ large enough that $3n+4 \ge N$, $|a_{3n+4} - L| < \varepsilon$.
