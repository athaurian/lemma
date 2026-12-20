---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q167"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 21
question_label: "Sample Test 21"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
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

$$\sum_{n=1}^{\infty}(-1)^{n+1}\frac{1}{\sqrt[3]{n}}$$

## Hint

Apply the alternating series test to $b_n = \frac{1}{\sqrt[3]{n}}$.

## Solution

Let $b_n = \frac{1}{\sqrt[3]{n}}$. Then $b_n > 0$ for all $n \ge 1$, the sequence is decreasing because $b_{n+1} < b_n$, and $b_n \to 0$ as $n \to \infty$.

By the alternating series test, the series converges.

It converges only conditionally, since $\sum_{n=1}^{\infty}\frac{1}{\sqrt[3]{n}}$ is a $p$-series with $p = \frac{1}{3} \le 1$, which diverges.
