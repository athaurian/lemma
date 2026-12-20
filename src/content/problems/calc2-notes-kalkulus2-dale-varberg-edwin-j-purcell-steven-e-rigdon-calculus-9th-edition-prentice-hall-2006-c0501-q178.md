---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q178"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 32
question_label: "Sample Test 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 19-32, indicate whether the given series converges or diverges and give a reason for your conclusion.

$$\sum_{n=1}^{\infty} \frac{(-1)^n}{1 + \ln n}$$

## Hint

Use the alternating series test with $b_n = \frac{1}{1+\ln n}$.

## Solution

Let $b_n = \frac{1}{1+\ln n}$. The function $x \mapsto 1+\ln x$ is increasing for $x > 0$, so $b_n$ is positive and decreasing. Also $b_n \to 0$ as $n \to \infty$.

By the alternating series test, the series converges.

It is not absolutely convergent: for $n \ge 3$, $1 + \ln n \le 2\ln n$, so $\frac{1}{1+\ln n} \ge \frac{1}{2\ln n}$, and $\sum \frac{1}{\ln n}$ diverges (for $n \ge 3$, $\ln n \le n$, so $\frac{1}{\ln n} \ge \frac{1}{n}$, and the harmonic series diverges). Hence the given series converges conditionally.
