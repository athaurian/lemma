---
id: "calc2-slides-05-infinite-series-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 15)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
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

If $r = 1$, then $S_n = na$, which grows without bound for $a \neq 0$, so $\{S_n\}$ diverges. If $r \neq 1$, subtract $rS_n$ from $S_n$:

$$S_n - rS_n = (a + ar + \cdots + ar^{n-1}) - (ar + ar^2 + \cdots + ar^n) = a - ar^n,$$

so

$$S_n(1-r) = a(1-r^n), \qquad S_n = \frac{a - ar^n}{1-r} = \frac{a}{1-r} - \frac{a}{1-r}r^n.$$

If $|r| < 1$, then $r^n \to 0$ (Section 9.1, Example 5), which gives

$$S = \lim_{n\to\infty} S_n = \frac{a}{1-r}.$$

If $|r| > 1$ or $r = -1$, the sequence $\{r^n\}$ does not converge. Its terms grow unboundedly in size when $|r|>1$ and alternate in sign when $r=-1$. Hence $\{S_n\}$ diverges. Together with the case $r = 1$, this shows that the geometric series diverges whenever $|r| \ge 1$.
