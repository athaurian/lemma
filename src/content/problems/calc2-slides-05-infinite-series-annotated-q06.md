---
id: "calc2-slides-05-infinite-series-annotated-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 6
question_label: "Example 1 (Section 9.2)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that a geometric series converges, and has sum

$$S = \frac{a}{1-r}$$

if $|r| < 1$, but diverges if $|r| \ge 1$.

## Hint

Compute the partial sums $S_n = a + ar + \cdots + ar^{n-1}$ by subtracting $rS_n$ from $S_n$, then let $n\to\infty$.

## Solution

The partial sums are

$$S_n = a + ar + ar^2 + \cdots + ar^{n-1}.$$

If $r = 1$, then $S_n = na$, which grows without bound for $a \neq 0$, so $\{S_n\}$ diverges. If $r \neq 1$, subtract:

$$S_n - rS_n = (a + ar + \cdots + ar^{n-1}) - (ar + ar^2 + \cdots + ar^n) = a - ar^n,$$

so

$$S_n(1-r) = a(1-r^n), \qquad S_n = \frac{a - ar^n}{1-r} = \frac{a}{1-r} - \frac{a}{1-r}r^n.$$

If $|r| < 1$, then $r^n \to 0$ (Section 9.1, Example 5), so

$$S = \lim_{n\to\infty} S_n = \frac{a}{1-r}.$$

If $|r| > 1$ or $r = -1$, the sequence $\{r^n\}$ does not converge. Its terms grow unboundedly in size when $|r|>1$ and alternate in sign when $r=-1$. Hence $\{S_n\}$ diverges. Together with the case $r = 1$, this shows the geometric series diverges whenever $|r| \ge 1$ (with $a \neq 0$).