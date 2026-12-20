---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q165"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 19
question_label: "Sample Test 19"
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

$$\sum_{n=1}^{\infty} \frac{n}{1 + n^2}$$

## Hint

Compare with the harmonic series, for example by the limit comparison test.

## Solution

For $n \ge 1$, $\frac{n}{1+n^2} \ge \frac{n}{n^2+n^2} = \frac{1}{2n}$.

The harmonic series $\sum_{n=1}^{\infty}\frac{1}{n}$ diverges, so $\sum_{n=1}^{\infty}\frac{1}{2n}$ diverges as well. By the direct comparison test, the given series diverges.

(Equivalently, the limit comparison test with $\frac{1}{n}$ gives $\frac{n/(1+n^2)}{1/n} = \frac{n^2}{1+n^2} \to 1$, and the harmonic series diverges.)
