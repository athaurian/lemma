---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q116"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 12
question_label: "Concepts Test 12"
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
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q116.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

$\sum_{n=1}^{\infty}\left(\frac{1}{n}\right)^n$ converges and has sum $S$ satisfying $1 < S < 2$.

## Hint

The first term is $1$ and the rest is dominated by a geometric series with ratio $\frac{1}{2}$.

## Solution

True. Write $S = \sum_{n=1}^{\infty}\frac{1}{n^n} = 1 + \frac{1}{4} + \frac{1}{27} + \cdots$.

The series converges by comparison. For $n \ge 2$ we have $n^n \ge 2^n$, hence $\frac{1}{n^n} \le \frac{1}{2^n}$. Since $\sum_{n=2}^{\infty}\frac{1}{2^n} = \frac{1}{2}$, it converges.

For the bounds, $S > 1$ because of the first term. And
$$S \le 1 + \sum_{n=2}^{\infty}\frac{1}{2^n} = 1 + \frac{1}{2} = \frac{3}{2} < 2.$$
So $1 < S < 2$ (numerically $S \approx 1.291$).
