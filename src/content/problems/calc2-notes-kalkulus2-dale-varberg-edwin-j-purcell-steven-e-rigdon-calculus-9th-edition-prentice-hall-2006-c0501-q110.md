---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q110"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 6
question_label: "Concepts Test 6"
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

If $\lim_{n \to \infty} a_{2n} = L$ and $\lim_{n \to \infty} a_{2n+1} = L$, then $\lim_{n \to \infty} a_n = L$.

## Hint

Every index $n$ is either even or odd, so the two subsequences cover all terms.

## Solution

True. Let $\varepsilon > 0$. Choose $N_1$ with $|a_{2n} - L| < \varepsilon$ for $n \ge N_1$, and $N_2$ with $|a_{2n+1} - L| < \varepsilon$ for $n \ge N_2$. Every integer $m \ge \max(2N_1, 2N_2+1)$ is either $2n$ or $2n+1$ with $n$ beyond the corresponding threshold, so $|a_m - L| < \varepsilon$. Hence $a_n \to L$.
