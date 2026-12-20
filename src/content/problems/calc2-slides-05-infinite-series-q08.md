---
id: "calc2-slides-05-infinite-series-q08"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series"
paper_slug: "calc2-slides-05-infinite-series"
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
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/3. Barisan & Deret Tak Hingga/05-Infinite Series.pdf (pp. 18-19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Show that the harmonic series

$$\sum_{n=1}^\infty \frac{1}{n} = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} + \cdots$$

diverges.

## Hint

Group the terms after $1+\frac{1}{2}$ into blocks of $2, 4, 8$ terms and show that each block exceeds $\frac{1}{2}$.

## Solution

Let $S_n = 1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n}$ and group the terms as

$$S_n = 1 + \frac{1}{2} + \left(\frac{1}{3}+\frac{1}{4}\right) + \left(\frac{1}{5}+\frac{1}{6}+\frac{1}{7}+\frac{1}{8}\right) + \left(\frac{1}{9}+\cdots+\frac{1}{16}\right) + \cdots + \frac{1}{n}.$$

The block with $2^k$ terms, from $\frac{1}{2^k+1}$ to $\frac{1}{2^{k+1}}$, is larger than $2^k \cdot \frac{1}{2^{k+1}} = \frac{1}{2}$, because every term in the block is at least the last one. For example

$$\frac{1}{3}+\frac{1}{4} > \frac{1}{4}+\frac{1}{4} = \frac{1}{2}, \qquad \frac{1}{5}+\cdots+\frac{1}{8} > 4\cdot\frac{1}{8} = \frac{1}{2}.$$

Hence, for every $m \ge 1$,

$$S_{2^m} > 1 + \frac{1}{2} + \underbrace{\frac{1}{2} + \cdots + \frac{1}{2}}_{m-1 \text{ copies}} = 1 + \frac{m}{2},$$

which grows without bound as $m\to\infty$. The partial sums are unbounded, which means the harmonic series diverges.
