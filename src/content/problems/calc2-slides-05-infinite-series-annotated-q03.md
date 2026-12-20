---
id: "calc2-slides-05-infinite-series-annotated-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 3
question_label: "Example 4 (Section 9.1)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Show that

$$\lim_{n\to\infty} \frac{\sin^3 n}{n} = 0.$$

## Hint

Bound $|\sin n|$ by $1$ and squeeze the sequence between $-1/n$ and $1/n$.

## Solution

Since $-1 \le \sin n \le 1$ for every integer $n$, also $-1 \le \sin^3 n \le 1$. For $n \ge 1$,

$$-\frac{1}{n} \le \frac{\sin^3 n}{n} \le \frac{1}{n}.$$

Both $\frac{1}{n}$ and $-\frac{1}{n}$ converge to $0$ as $n\to\infty$. By the Squeeze Theorem,

$$\lim_{n\to\infty} \frac{\sin^3 n}{n} = 0.$$