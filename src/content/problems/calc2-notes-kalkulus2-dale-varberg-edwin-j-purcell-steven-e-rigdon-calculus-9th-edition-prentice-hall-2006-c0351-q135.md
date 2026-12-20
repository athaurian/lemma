---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q135
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 35
question_label: '35'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Sketch the graph of the solution in Problem 34 when \(y_0 = 6.4\), \(L = 16\), and \(k = 0.00186\) (a *logistic model* for world population; see the discussion at the beginning of this section). Note that \(\lim_{t\to\infty} y = 16\).

## Hint

Insert the values into the logistic solution, locate the inflection point at $y = L/2$, and note the horizontal asymptote $y = 16$.

## Solution

With $y_0 = 6.4$, $L = 16$, and $k = 0.00186$,
$$y(t) = \frac{102.4}{6.4 + 9.6e^{-0.02976t}}.$$
Key features of the graph:
- $y(0) = 6.4$ and $y$ increases toward the asymptote $y = 16$.
- The curve is concave up while $y < 8$, has an inflection point at $y = 8$ (where $6.4 + 9.6e^{-0.02976t} = 12.8$, that is $t \approx 13.6$), and is concave down afterwards.
- The horizontal asymptote is $y = 16$, in agreement with $\lim_{t\to\infty} y = 16$.

A sketch shows an S-shaped curve starting at $(0, 6.4)$, steepest at the inflection point $(13.6, 8)$, flattening toward the line $y = 16$.
