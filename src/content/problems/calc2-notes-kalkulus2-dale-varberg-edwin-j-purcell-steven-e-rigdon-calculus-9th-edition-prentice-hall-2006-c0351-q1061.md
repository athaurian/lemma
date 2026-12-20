---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q1061
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.9'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps69
question_number: 61
question_label: '61'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 388 / book p. 379)
has_diagram: false
---
## Problem

61. Draw the graphs of $y = \sinh x$, $y = \ln(x + \sqrt{x^2 + 1})$, and $y = x$ using the same axes and scaled so that $-3 \le x \le 3$ and $-3 \le y \le 3$. What does this demonstrate?

## Hint

Compare $\ln(x + \sqrt{x^2 + 1})$ with the inverse hyperbolic sine.

## Solution

Since $y = \sinh^{-1}x$ satisfies $x = \sinh y = \frac{e^y - e^{-y}}{2}$, solving for $y$ gives $e^y = x + \sqrt{x^2 + 1}$, hence
$$\sinh^{-1}x = \ln(x + \sqrt{x^2 + 1}).$$
So the second graph is exactly the graph of the inverse of $y = \sinh x$, and the plot demonstrates the inverse relationship: the two curves are mirror images of each other across the line $y = x$.
