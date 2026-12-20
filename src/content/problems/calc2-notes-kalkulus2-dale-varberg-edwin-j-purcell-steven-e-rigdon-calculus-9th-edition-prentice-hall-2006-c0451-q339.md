---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q339"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.4 - Positive Series: Other Tests"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 16
question_label: "9.4 Exercise 16"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q339.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 482)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*In Problems 11–34, determine convergence or divergence for each of the series. Indicate the test you use.*

16. $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{2^{n}}$

## Hint

The exponential $2^n$ dominates the slowly growing logarithm. Try the Ratio Test or compare with $\sum \frac{n}{2^n}$.

## Solution

Use the **Ratio Test** with $a_n = \frac{\ln n}{2^{n}}$:

$$\frac{a_{n+1}}{a_n} = \frac{\ln(n+1)}{\ln n}\cdot\frac{1}{2} \longrightarrow \frac{1}{2} < 1,$$

since $\frac{\ln(n+1)}{\ln n} \to 1$. Hence the series converges.

(Alternatively, $\ln n < n$ gives $\frac{\ln n}{2^n} < \frac{n}{2^n}$, and $\sum \frac{n}{2^n}$ converges by comparison with the convergent geometric-type series checked by the Ratio Test.)
