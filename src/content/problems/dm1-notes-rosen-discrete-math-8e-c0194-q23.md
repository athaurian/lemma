---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q23"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 23
question_label: "2.4 #23"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q23.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

Find a recurrence relation for the balance $B(k)$ owed at the end of $k$ months on a loan of \$5000 at a rate of 7% if a payment of \$100 is made each month. [Hint: Express $B(k)$ in terms of $B(k - 1)$; the monthly interest is $(0.07/12)B(k - 1)$.]

## Hint

Each month adds one month of interest at the annual rate divided by 12, then subtracts the payment.

## Solution

The balance grows by the monthly interest and drops by the payment:

$$
B(k) = B(k-1) + \frac{0.07}{12}B(k-1) - 100 = \boxed{\left(1 + \frac{0.07}{12}\right)B(k-1) - 100},
$$

for $k \ge 1$, with $B(0) = 5000$.
