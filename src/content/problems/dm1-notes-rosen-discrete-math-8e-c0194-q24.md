---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q24"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 24
question_label: "2.4 #24"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q24.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

a) Find a recurrence relation for the balance $B(k)$ owed at the end of $k$ months on a loan at a rate of $r$ if a payment $P$ is made on the loan each month. [Hint: Express $B(k)$ in terms of $B(k - 1)$ and note that the monthly interest rate is $r/12$.]

b) Determine what the monthly payment $P$ should be so that the loan is paid off after $T$ months.

## Hint

Part (a) is geometric growth with a constant subtraction. For (b), iterate to get $B(T)$ in closed form and set it equal to zero.

## Solution

a) With monthly interest rate $r/12$,
$$
B(k) = \boxed{\left(1 + \frac{r}{12}\right)B(k-1) - P}, \quad B(0) = L,
$$
where $L$ is the original loan amount.

b) Let $\alpha = 1 + r/12$. Iterating gives
$$
B(T) = \alpha^T L - P\frac{\alpha^T - 1}{\alpha - 1}.
$$
Setting $B(T) = 0$ and solving for $P$:
$$
P = \frac{L \alpha^T (\alpha - 1)}{\alpha^T - 1} = \boxed{\frac{L (r/12)\left(1 + r/12\right)^T}{\left(1 + r/12\right)^T - 1}}.
$$
