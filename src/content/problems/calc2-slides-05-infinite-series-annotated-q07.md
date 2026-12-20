---
id: "calc2-slides-05-infinite-series-annotated-q07"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Infinite Series (Annotated)"
paper_slug: "calc2-slides-05-infinite-series-annotated"
question_number: 7
question_label: "Example 2 (Section 9.2)"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-infinite-series-annotated-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/05-Infinite Series - Annotated.pdf (p. 16)"
rubric_files: []
references:
  - kind: "problem"
    label: "Example 1 (Section 9.2)"
    id: "calc2-slides-05-infinite-series-annotated-q06"
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights. Those fields are recorded as Unknown or null."
---

## Problem

Use the result of Example 1 to find the sum of the following two geometric series.

(a) $\frac{4}{3} + \frac{4}{9} + \frac{4}{27} + \frac{4}{81} + \cdots$

(b) $0.515151\ldots = \frac{51}{100} + \frac{51}{10{,}000} + \frac{51}{1{,}000{,}000} + \cdots$

## Hint

Identify the first term $a$ and the ratio $r$ in each series, check that $|r|<1$, then use $S = a/(1-r)$.

## Solution

(a) Here $a = \frac{4}{3}$ and $r = \frac{1}{3}$, so $|r| < 1$ and

$$S = \frac{4/3}{1-1/3} = \frac{4/3}{2/3} = 2.$$

(b) Here $a = \frac{51}{100}$ and $r = \frac{1}{100}$, so

$$S = \frac{51/100}{1-1/100} = \frac{51/100}{99/100} = \frac{51}{99} = \frac{17}{33}.$$

Indeed $\frac{17}{33} = 0.515151\ldots$, agreeing with the repeating decimal.