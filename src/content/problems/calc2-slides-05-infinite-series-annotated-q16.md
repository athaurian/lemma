---
id: "calc2-slides-05-infinite-series-annotated-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 16
question_label: "Example 4 (Section 9.5)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 42)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that

$$\sum_{n=1}^\infty (-1)^{n+1}\frac{3^n}{n!}$$

converges absolutely.

## Hint

Apply the Absolute Ratio Test to $|u_n| = \frac{3^n}{n!}$.

## Solution

Let $u_n = (-1)^{n+1}\frac{3^n}{n!}$, so $|u_n| = \frac{3^n}{n!}$. Then

$$\rho = \lim_{n\to\infty} \frac{|u_{n+1}|}{|u_n|} = \lim_{n\to\infty} \frac{3^{n+1}}{(n+1)!}\cdot\frac{n!}{3^n} = \lim_{n\to\infty} \frac{3}{n+1} = 0.$$

Since $\rho = 0 < 1$, the Absolute Ratio Test shows that $\sum |u_n|$ converges. Hence $\sum u_n$ converges absolutely, which implies that it converges. (Its sum is $1 - e^{-3}$.)