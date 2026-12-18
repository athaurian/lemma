---
id: "calc1-notes-varberg-calculus-c0366-q35"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 35
question_label: "6.6 Exercise 35"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q35.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $0 \le f(x) \le g(x)$ for all $x$ in $[0, 1]$, and let $R$ and $S$ be the regions under the graphs of $f$ and $g$, respectively. Prove or disprove that $\bar{y}_R \le \bar{y}_S$.

## Hint

The assertion is false; look for functions where the larger function is spread out much lower.

## Solution

The assertion is **false**. Take
$$f(x) = x^{100}, \qquad g(x) = x^{100} + \frac{1}{10}.$$
Then $0 \le f(x) \le g(x)$ on $[0,1]$. For a region under $u \ge 0$,
$$\bar{y} = \frac{\frac{1}{2}\int_0^1 u^2\,dx}{\int_0^1 u\,dx}.$$
For $f$:
$$\bar{y}_R = \frac{\frac{1}{2}\cdot\frac{1}{201}}{\frac{1}{101}} = \frac{101}{402} \approx 0.251.$$
For $g$, using $\int_0^1 g = \frac{1}{101} + \frac{1}{10}$ and $\int_0^1 g^2 = \frac{1}{201} + \frac{1}{55} + \frac{1}{100}$:
$$\bar{y}_S = \frac{\frac{1}{2}\left(\frac{1}{201} + \frac{2}{10}\cdot\frac{1}{101} + \frac{1}{100}\right)}{\frac{1}{101} + \frac{1}{10}} = \frac{34421}{446220} \approx 0.077.$$
Thus $\bar{y}_S < \bar{y}_R$ even though $g \ge f$: adding a modest amount of area low down can pull the centroid down.
