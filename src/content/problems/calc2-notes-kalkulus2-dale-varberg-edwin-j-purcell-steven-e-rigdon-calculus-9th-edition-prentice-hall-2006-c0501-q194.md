---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q194"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 48
question_label: "Sample Test 48"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q194.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

Determine how large $n$ must be so that using the $n$th partial sum to approximate the series $\sum_{k=1}^{\infty}\frac{1}{9+k^2}$ gives an error of no more than $0.00005$.

## Hint

Use the integral test remainder estimate $R_n \le \int_n^{\infty}\frac{dx}{9+x^2}$ and solve the inequality.

## Solution

Let $f(x) = \frac{1}{9+x^2}$, which is positive and decreasing for $x > 0$. The remainder after $n$ terms satisfies
$$R_n = \sum_{k=n+1}^{\infty}\frac{1}{9+k^2} \le \int_n^{\infty}\frac{dx}{9+x^2} = \left[\frac{1}{3}\arctan\frac{x}{3}\right]_n^{\infty} = \frac{1}{3}\left(\frac{\pi}{2} - \arctan\frac{n}{3}\right).$$
We need this bound to be at most $0.00005 = 5 \times 10^{-5}$, that is,
$$\frac{\pi}{2} - \arctan\frac{n}{3} \le 1.5 \times 10^{-4}.$$
Since $\frac{\pi}{2} - \arctan t = \arctan\frac{1}{t}$ for $t > 0$,
$$\arctan\frac{3}{n} \le 1.5 \times 10^{-4},$$
so $\frac{3}{n} \le \tan(1.5\times 10^{-4})$, which gives $n \ge \frac{3}{\tan(1.5 \times 10^{-4})} \approx 19999.998$.

Hence $n = 20000$ is enough (and $n = 19999$ is not guaranteed by this estimate).
