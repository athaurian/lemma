---
id: "calc2-slides-05-infinite-series-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
question_number: 19
question_label: "Example 5 (Section 9.6)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 51)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find the convergence set for

$$\sum_{n=0}^\infty \frac{(x-1)^n}{(n+1)^2}.$$

## Hint

Apply the Absolute Ratio Test, then check the endpoints $x = 0$ and $x = 2$ by substitution.

## Solution

By the Absolute Ratio Test,

$$\rho = \lim_{n\to\infty} \left| \frac{(x-1)^{n+1}}{(n+2)^2} \div \frac{(x-1)^n}{(n+1)^2} \right| = \lim_{n\to\infty} |x-1|\left(\frac{n+1}{n+2}\right)^2 = |x-1|.$$

Thus the series converges if $|x-1| < 1$, that is if $0 < x < 2$, and diverges if $|x-1| > 1$.

At $x = 0$: the series is $\sum_{n=0}^\infty \frac{(-1)^n}{(n+1)^2}$, which converges absolutely because $\sum_{n=0}^\infty \frac{1}{(n+1)^2}$ converges ($p$-series with $p = 2 > 1$).

At $x = 2$: the series is $\sum_{n=0}^\infty \frac{1}{(n+1)^2}$, which converges for the same reason.

Hence the convergence set is the closed interval $[0, 2]$.
