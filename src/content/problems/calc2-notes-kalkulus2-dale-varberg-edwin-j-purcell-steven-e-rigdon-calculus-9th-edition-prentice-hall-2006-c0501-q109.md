---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 5
question_label: "Concepts Test 5"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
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

If $\lim_{n \to \infty} a_{mn} = L$ for every positive integer $m \ge 2$, then $\lim_{n \to \infty} a_n = L$.

## Hint

Try a sequence that is $1$ only on a sparse set of indices, such as the primes.

## Solution

False. Define
$$a_n = \begin{cases} 1, & n \text{ prime}, \\ 0, & \text{otherwise}. \end{cases}$$
For every $m \ge 2$ and every $n \ge 2$, the number $mn$ is composite, so $a_{mn} = 0$. Hence $\lim_{n \to \infty} a_{mn} = 0$ for every $m \ge 2$, with $L = 0$. However, $a_n$ does not converge: it equals $1$ along the primes and $0$ along the composites.
