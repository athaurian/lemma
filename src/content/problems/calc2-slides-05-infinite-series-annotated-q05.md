---
id: "calc2-slides-05-infinite-series-annotated-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 5
question_label: "Example 6 (Section 9.1)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 12)"
rubric_files: []
references:
  - kind: "theorem"
    label: "Theorem D"
    source: "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf"
    page: 11
    excerpt: 'If $U$ is an upper bound for a nondecreasing sequence $\{a_n\}$, then the sequence converges to a limit $A$ that is less than or equal to $U$. Similarly, if $L$ is a lower bound for a nonincreasing sequence $\{b_n\}$, then the sequence $\{b_n\}$ converges to a limit $B$ that is greater than or equal to $L$.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that the sequence

$$b_n = \frac{n^2}{2^n}$$

converges by using Theorem D.

## Hint

Show that the sequence is decreasing for $n \ge 3$ and bounded below, then apply the Monotonic Sequence Theorem to its tail.

## Solution

Every term is positive, so the sequence is bounded below by $0$. For $n \ge 3$, compare consecutive terms:

$$b_n > b_{n+1} \iff \frac{n^2}{2^n} > \frac{(n+1)^2}{2^{n+1}} \iff 2n^2 > (n+1)^2 \iff n(n-2) > 1.$$

The last inequality is true for every $n \ge 3$, because $n(n-2)$ increases for $n \ge 1$. Hence $\{b_n\}$ is nonincreasing for $n \ge 3$ and bounded below by $0$. Theorem D, applied with lower bound $L = 0$, shows that the tail of the sequence converges. The sequence $\{b_n\}$ itself then converges too. Its limit is $0$, as l'Hôpital's Rule applied to $x^2/2^x$ shows.