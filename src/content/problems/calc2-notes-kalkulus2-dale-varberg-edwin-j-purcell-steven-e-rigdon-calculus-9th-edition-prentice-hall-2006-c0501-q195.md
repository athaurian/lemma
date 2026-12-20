---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q195"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 49
question_label: "Sample Test 49"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q195.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Determine how large $n$ must be so that using the $n$th partial sum to approximate the series $\sum_{k=1}^{\infty}\frac{k}{e^{k^2}}$ gives an error of no more than $0.000005$.

## Hint

The function $xe^{-x^2}$ is decreasing for $x \ge 1$. Estimate the remainder with $\int_n^{\infty} xe^{-x^2}dx$.

## Solution

Let $f(x) = xe^{-x^2}$. For $x \ge 1$, $f'(x) = e^{-x^2}(1 - 2x^2) < 0$, so $f$ is decreasing. The remainder after $n$ terms satisfies
$$R_n = \sum_{k=n+1}^{\infty} ke^{-k^2} \le \int_n^{\infty}xe^{-x^2}dx = \left[-\frac{1}{2}e^{-x^2}\right]_n^{\infty} = \frac{1}{2}e^{-n^2}.$$
We need $\frac{1}{2}e^{-n^2} \le 0.000005 = 5 \times 10^{-6}$, that is,
$$e^{-n^2} \le 10^{-5}, \qquad n^2 \ge \ln 10^5 = 5\ln 10 \approx 11.5129.$$
Thus $n \ge \sqrt{11.5129} \approx 3.393$, so $n = 4$ is enough (and $n = 3$ is not guaranteed).
