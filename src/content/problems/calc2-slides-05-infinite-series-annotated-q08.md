---
id: "calc2-slides-05-infinite-series-annotated-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 8
question_label: "Example 6 (Section 9.2)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 18-19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that the harmonic series

$$\sum_{n=1}^\infty \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} + \cdots$$

diverges.

## Hint

Group the terms after $1+\frac{1}{2}$ into blocks $\left(\frac{1}{3}+\frac{1}{4}\right)$, $\left(\frac{1}{5}+\cdots+\frac{1}{8}\right)$ of $2, 4, 8$ terms and show each block exceeds $\frac{1}{2}$.

## Solution

Let $S_n = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n}$ and group the terms as

$$S_n = 1 + \frac{1}{2} + \left(\frac{1}{3}+\frac{1}{4}\right) + \left(\frac{1}{5}+\frac{1}{6}+\frac{1}{7}+\frac{1}{8}\right) + \left(\frac{1}{9}+\cdots+\frac{1}{16}\right) + \cdots + \frac{1}{n}.$$

Each block with $2^k$ terms ending at $\frac{1}{2^{k+1}}$ is larger than $2^k \cdot \frac{1}{2^{k+1}} = \frac{1}{2}$, because every term in the block is at least the last one. For example

$$\frac{1}{3}+\frac{1}{4} > \frac{1}{4}+\frac{1}{4} = \frac{1}{2}, \qquad \frac{1}{5}+\cdots+\frac{1}{8} > 4\cdot\frac{1}{8} = \frac{1}{2}.$$

Hence

$$S_{2^k} > 1 + \frac{1}{2} + \underbrace{\frac{1}{2} + \cdots + \frac{1}{2}}_{k \text{ copies}} = 1 + \frac{k+1}{2},$$

which grows without bound as $k\to\infty$. The partial sums are unbounded, which means the harmonic series diverges.