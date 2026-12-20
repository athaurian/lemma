---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q219"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 42
question_label: "Sample Test 42"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q219.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A page of a book is to contain 27 square inches of print. If the margins at the top, bottom, and one side are 2 inches and the margin at the other side is 1 inch, what size page would use the least paper?

## Hint

With print size $x \times y$ and $xy = 27$, minimize the page area $(x+3)(y+4)$.

## Solution

Let the printed area be $x$ inches wide and $y$ inches tall, with $xy = 27$. With the 2-inch top and bottom margins and 2- and 1-inch side margins, the page is $(x + 3)$ by $(y + 4)$ inches, so its area is
$$A = (x+3)(y+4) = (x+3)\left(\frac{27}{x} + 4\right) = 39 + 4x + \frac{81}{x}.$$
$$\frac{dA}{dx} = 4 - \frac{81}{x^2} = 0 \Rightarrow x = \frac92 = 4.5, \quad y = \frac{27}{4.5} = 6.$$
Since $A'' = 162/x^3 > 0$, this is the minimum. The page is
$$\boxed{(4.5 + 3) \times (6 + 4) = 7.5 \text{ in} \times 10 \text{ in}}.$$
