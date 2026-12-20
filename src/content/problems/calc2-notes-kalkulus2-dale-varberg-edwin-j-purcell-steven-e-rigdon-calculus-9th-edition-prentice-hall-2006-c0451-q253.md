---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q253"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 27
question_label: "9.2 Exercise 27"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q253.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

27. Suppose that the government pumps an extra \$1 billion into the economy. Assume that each business and individual saves 25\% of its income and spends the rest, so of the initial \$1 billion, 75\% is respent by individuals and businesses. Of that amount, 75\% is spent, and so forth. What is the total increase in spending due to the government action? (This is called the *multiplier effect* in economics.)

## Hint

The total is $1 + \frac{3}{4} + \left(\frac{3}{4}\right)^2 + \cdots$ billion dollars.

## Solution

The initial injection is $1$ billion. Three quarters of it is respent, adding $\frac{3}{4}$ billion, then three quarters of that amount is respent, adding $\left(\frac{3}{4}\right)^2$ billion, and so on. The total increase in spending is

$$1 + \frac{3}{4} + \left(\frac{3}{4}\right)^{2} + \cdots = \frac{1}{1-3/4} = 4 \text{ billion dollars}.$$

This is the multiplier effect: a $1$ billion injection produces $4$ billion of total spending when the marginal propensity to consume is $\frac{3}{4}$.
