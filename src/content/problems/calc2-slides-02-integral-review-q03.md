---
id: "calc2-slides-02-integral-review-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 3
question_label: "Example 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Show that if $r$ is a rational number different from $-1$, then

$$
\int_a^b x^r\,dx = \frac{b^{r+1}}{r+1} - \frac{a^{r+1}}{r+1}.
$$

## Hint

Use the Second Fundamental Theorem of Calculus with the antiderivative $F(x) = \frac{x^{r+1}}{r+1}$.

## Solution

Let $r \neq -1$ be rational and let $[a, b]$ be an interval on which $x^r$ is defined and continuous. Define

$$
F(x) = \frac{x^{r+1}}{r+1}.
$$

By the power rule, $F'(x) = x^r$ on that interval, which means $F$ is an antiderivative of $f(x) = x^r$. Since $f$ is continuous on $[a, b]$, the Second Fundamental Theorem of Calculus applies and

$$
\int_a^b x^r\,dx = F(b) - F(a) = \frac{b^{r+1}}{r+1} - \frac{a^{r+1}}{r+1}.
$$

If $r < 0$, we require that $0 \notin [a, b]$, because $x^r = \frac{1}{x^{-r}}$ is undefined at $x = 0$ and blows up near it. Hence $x^r$ is not continuous on any interval containing $0$. On an interval avoiding $0$ the function is continuous and the theorem applies.
