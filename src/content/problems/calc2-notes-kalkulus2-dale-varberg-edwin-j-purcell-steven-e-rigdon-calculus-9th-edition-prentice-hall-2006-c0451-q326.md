---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q326"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "9.4 Exercise 3"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q326.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 1–4, use the Limit Comparison Test to determine convergence or divergence.*

3. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n\sqrt{n+1}}$

## Hint

The term behaves like $\frac{1}{n^{3/2}}$.

## Solution

Since $\sqrt{n+1} \approx \sqrt{n}$, the term behaves like $\frac{1}{n^{3/2}}$. Take $b_n = \frac{1}{n^{3/2}}$:

$$\lim_{n \to \infty} \frac{a_n}{b_n} = \lim_{n \to \infty} \frac{n^{3/2}}{n\sqrt{n+1}} = \lim_{n \to \infty} \sqrt{\frac{n}{n+1}} = 1,$$

which is finite and positive. Since $\sum \frac{1}{n^{3/2}}$ converges ($p$-series with $p = \frac{3}{2} > 1$), the given series converges.
