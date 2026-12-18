---
id: "calc1-notes-varberg-calculus-c0268-q167"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 62
question_label: "62"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q167.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 296 / book p. 291)"
---

## Problem

The velocity of an object is

$$v(t) = \begin{cases} 5 & \text{if } 0 \le t \le 100\\ 6-t/100 & \text{if } 100 < t \le 700\\ -1 & \text{if } t > 700\end{cases}$$

(a) Assuming that the object is at the origin at time $0$, find a formula for its position at time $t$ ($t \ge 0$).

(b) What is the farthest to the right of the origin that this object ever gets?

(c) When, if ever, does the object return to the origin?

## Hint

Accumulate the area under $v$ piece by piece, and remember that the object moves right while $v > 0$ and left while $v < 0$.

## Solution

(a) For $0 \le t \le 100$: $s(t) = \boxed{5t}$.

For $100 < t \le 700$:

$$s(t) = 500+\int_{100}^t\left(6-\frac{\tau}{100}\right)d\tau = 500+6(t-100)-\frac{t^2-10000}{200} = \boxed{-\frac{t^2}{200}+6t-50}.$$

For $t > 700$, $s(700) = 1700$, so $s(t) = 1700-(t-700) = \boxed{2400-t}$.

(b) Since $v > 0$ until $t = 600$ and $v < 0$ afterwards, the farthest right point is at $t = 600$:

$$s(600) = -\frac{360000}{200}+3600-50 = \boxed{1750}.$$

(c) On $t > 700$ we have $s(t) = 2400-t = 0$ at $t = 2400$. Earlier, $s$ is positive throughout: it rises to $1750$ and decreases only to $1700$ by $t = 700$. So the object returns to the origin at $\boxed{t = 2400}$.
