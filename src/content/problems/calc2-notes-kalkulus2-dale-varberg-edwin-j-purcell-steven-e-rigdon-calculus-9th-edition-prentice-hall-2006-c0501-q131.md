---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q131"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Concepts Test"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-concepts-test"
question_number: 27
question_label: "Concepts Test 27"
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
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q131.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 514)"
rubric_files: []
has_diagram: false
---

## Problem

$\left|\sum_{n=1}^{\infty}(-1)^{n+1}\frac{1}{n} - \sum_{n=1}^{99}(-1)^{n+1}\frac{1}{n}\right| < 0.01.$

## Hint

The remainder of a convergent alternating series is at most the first omitted term.

## Solution

True. The series is the alternating harmonic series, whose sum is $\ln 2$. The second sum is its $99$th partial sum $S_{99}$. The alternating series remainder estimate gives
$$\left|\sum_{n=1}^{\infty}(-1)^{n+1}\frac{1}{n} - S_{99}\right| \le \frac{1}{100} = 0.01.$$
The inequality is strict because the sum lies strictly between consecutive partial sums of a strictly alternating decreasing series. Numerically the difference is about $0.005$: $\ln 2 \approx 0.693147$ and $S_{99} \approx 0.698172$.
