---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 31
question_label: "Concepts Test 31"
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

If $f(x) = \sum_{n=0}^{\infty} a_n x^n$ and if the series converges at $x = 1.5$, then $\int_0^1 f(x)\,dx = \sum_{n=0}^{\infty} a_n/(n+1)$.

## Hint

A power series can be integrated term by term inside its interval of convergence.

## Solution

True. Convergence at $x = 1.5$ implies that the radius of convergence is at least $1.5$, so the interval of convergence contains $(-1.5, 1.5)$, and $[0,1]$ lies inside it. On this interval $f$ is continuous and the power series can be integrated term by term:
$$\int_0^1 f(x)\,dx = \sum_{n=0}^{\infty} a_n \int_0^1 x^n\,dx = \sum_{n=0}^{\infty}\frac{a_n}{n+1}.$$
