---
id: "calc2-quiz-03-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Kalkulus 2 (6 Maret 2026)"
paper_slug: "calc2-quiz-03"
question_number: 4
question_label: "2B"
points: 40
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket B.pdf (pp. 2-3)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket B.pdf (pp. 2-3)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the official solution sheet is the only source, and it prints the problem statement above each solution."
  - "Academic year and term inferred from the printed date (6 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan interval konvergensi dari deret pangkat berikut ini.

$$\sum_{n=1}^{\infty} \frac{(x-2024)^n}{n^5 \cdot 5^n}$$

## Hint

Apply the ratio test with $x$ fixed. The limit is $\frac{|x-2024|}{5}$, so the radius is 5 around 2024. Check both endpoints separately.

## Solution

With $a_n = \dfrac{(x-2024)^n}{n^5 \cdot 5^n}$,

$$\lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = |x-2024| \lim_{n \to \infty} \frac{n^5}{5(n+1)^5} = \frac{|x-2024|}{5}.$$

The series converges absolutely when $\frac{|x-2024|}{5} < 1$, that is $|x-2024| < 5$, or $2019 < x < 2029$.

At the left endpoint $x = 2019$,

$$\sum_{n=1}^{\infty} \frac{(-5)^n}{n^5 \cdot 5^n} = \sum_{n=1}^{\infty} \frac{(-1)^n}{n^5},$$

which converges by the alternating series test, and in fact absolutely since $p = 5 > 1$.

At the right endpoint $x = 2029$,

$$\sum_{n=1}^{\infty} \frac{5^n}{n^5 \cdot 5^n} = \sum_{n=1}^{\infty} \frac{1}{n^5},$$

a $p$-series with $p = 5 > 1$, so it converges.

Since the series converges at both endpoints, the interval of convergence is $[2019, 2029]$.

## Rubric Notes

Point weight printed in the source: 40 points.

Official solution, verbatim (math in KaTeX):

- Maka menurut alternating series test, deret $\sum_{n=1}^{\infty} \frac{(-1)^n}{n^5}$ konvergen.
- Merupakan p-series dengan $p = 5$. Karena $p > 1$ deret ini konvergen.
- Karena deret konvergen di kedua titik ujung, maka interval konvergensinya: $[2019, 2029]$.

Re-checked with SymPy: $\sum \frac{(-1)^n}{n^5}$ and $\sum \frac{1}{n^5}$ both converge.