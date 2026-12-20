---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q317
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 21
question_label: '21'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q317.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

In Problem 19, suppose that the woman uses a motorboat that goes 20 miles per hour. Then where should she land?

## Hint

With a 20 mile per hour boat, compare the boat speed with the walking speed of 4 miles per hour in the time function of Problem 19.

## Solution

The total time is now

$$T(x) = \frac{\sqrt{4 + x^{2}}}{20} + \frac{10 - x}{4}, \qquad 0 \le x \le 10.$$

$$T'(x) = \frac{x}{20\sqrt{4 + x^{2}}} - \frac{1}{4}.$$

Since $\frac{x}{\sqrt{4 + x^{2}}} < 1$, we have $T'(x) < \frac{1}{20} - \frac{1}{4} < 0$ for every $x$. So $T$ is decreasing on $[0,10]$ and the least time occurs at the right endpoint:

$$\boxed{x = 10},$$

that is, she should take the motorboat directly to the town.
