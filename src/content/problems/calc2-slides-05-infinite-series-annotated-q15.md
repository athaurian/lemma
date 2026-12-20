---
id: "calc2-slides-05-infinite-series-annotated-q15"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 15
question_label: "Example 2 (Section 9.5)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 40)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that

$$\frac{1}{1!} - \frac{1}{2!} + \frac{1}{3!} - \frac{1}{4!} + \cdots$$

converges. Calculate $S_5$ and estimate the error made by using this as a value for the sum of the whole series.

## Hint

Apply the Alternating Series Test, then use the error bound $|S - S_n| \le a_{n+1}$.

## Solution

Write the series as $\sum_{n=1}^\infty (-1)^{n+1}\frac{1}{n!}$ and let $a_n = \frac{1}{n!}$. The sequence $a_n$ is positive, decreasing ($a_{n+1} = \frac{a_n}{n+1} < a_n$), and $a_n \to 0$. By the Alternating Series Test the series converges.

The fifth partial sum is

$$S_5 = 1 - \frac{1}{2} + \frac{1}{6} - \frac{1}{24} + \frac{1}{120} = \frac{19}{30} \approx 0.6333.$$

The Alternating Series Test gives the error bound

$$|S - S_5| \le a_6 = \frac{1}{6!} = \frac{1}{720} \approx 0.0014.$$

For comparison, the exact sum is $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n!} = 1-\frac{1}{e} \approx 0.6321$, so the actual error $|S - S_5| \approx 0.0012$ is within the estimate.