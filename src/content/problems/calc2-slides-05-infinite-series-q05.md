---
id: "calc2-slides-05-infinite-series-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (p. 12)"
rubric_files: []
references:
  - kind: "theorem"
    label: "Theorem D"
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf"
    page: 11
    excerpt: 'If $U$ is an upper bound for a nondecreasing sequence $\{a_n\}$, then the sequence converges to a limit $A$ that is less than or equal to $U$. Similarly, if $L$ is a lower bound for a nonincreasing sequence $\{b_n\}$, then the sequence $\{b_n\}$ converges to a limit $B$ that is greater than or equal to $L$.'
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Show that the sequence

$$b_n = \frac{n^2}{2^n}$$

converges by using Theorem D.

## Hint

Show that the sequence is decreasing for $n \ge 3$ and bounded below, then apply the Monotonic Sequence Theorem to its tail.

## Solution

Every term is positive, so the sequence is bounded below by $0$. For $n \ge 3$ the sequence decreases. Comparing consecutive terms,

$$\frac{b_{n+1}}{b_n} = \frac{(n+1)^2}{2n^2} < 1,$$

because $(n+1)^2 < 2n^2$. Theorem D then applies with lower bound $L = 0$ and shows that the sequence converges. The limit is $0$, as l'Hôpital's Rule applied to $x^2/2^x$ shows.
