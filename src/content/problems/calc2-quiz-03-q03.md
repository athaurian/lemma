---
id: "calc2-quiz-03-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Kalkulus 2 (6 Maret 2026)"
paper_slug: "calc2-quiz-03"
question_number: 3
question_label: "2A"
points: 40
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket A.pdf (pp. 2-3)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 3 Paket A.pdf (pp. 2-3)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: the official solution sheet is the only source, and it prints the problem statement above each solution."
  - "Academic year and term inferred from the printed date (6 Maret 2026) as 2025/2026 Even."
---

## Problem

Tentukan interval konvergensi dari deret pangkat berikut ini.

$$\sum_{n=1}^{\infty} \frac{(x-2025)^n}{n^7 \cdot 7^n}$$

## Hint

Apply the ratio test with $x$ fixed. The limit is $\frac{|x-2025|}{7}$, so the radius is 7 around 2025. Check both endpoints separately.

## Solution

With $a_n = \dfrac{(x-2025)^n}{n^7 \cdot 7^n}$,

$$\lim_{n \to \infty} \left| \frac{a_{n+1}}{a_n} \right| = |x-2025| \lim_{n \to \infty} \frac{n^7}{7(n+1)^7} = \frac{|x-2025|}{7}.$$

The series converges absolutely when $\frac{|x-2025|}{7} < 1$, that is $|x-2025| < 7$, or $2018 < x < 2032$.

At the left endpoint $x = 2018$,

$$\sum_{n=1}^{\infty} \frac{(-7)^n}{n^7 \cdot 7^n} = \sum_{n=1}^{\infty} \frac{(-1)^n}{n^7},$$

which converges by the alternating series test, and in fact absolutely since $p = 7 > 1$.

At the right endpoint $x = 2032$,

$$\sum_{n=1}^{\infty} \frac{7^n}{n^7 \cdot 7^n} = \sum_{n=1}^{\infty} \frac{1}{n^7},$$

a $p$-series with $p = 7 > 1$, so it converges.

Since the series converges at both endpoints, the interval of convergence is $[2018, 2032]$.

## Rubric Notes

Point weight printed in the source: 40 points.

Official solution, verbatim (math in KaTeX):

- Maka menurut alternating series test, deret $\sum_{n=1}^{\infty} \frac{(-1)^n}{n^7}$ konvergen.
- Merupakan p-series dengan $p = 7$. Karena $p > 1$ deret ini konvergen.
- Karena deret konvergen di kedua titik ujung, maka interval konvergensinya: $[2018, 2032]$.

Re-checked with SymPy: $\sum \frac{(-1)^n}{n^7}$ and $\sum \frac{1}{n^7}$ both converge.