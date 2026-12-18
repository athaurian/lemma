---
id: "dm1-notes-mcs-mit-c0613-q03"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 3
question_label: "14.3"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q03.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 645)"
has_diagram: false
---

## Problem

Sammy the Shark is a financial service provider who offers loans on the following terms.

- Sammy loans a client $m$ dollars in the morning. This puts the client $m$ dollars in debt to Sammy.
- Each evening, Sammy first charges a service fee which increases the client's debt by $f$ dollars, and then Sammy charges interest, which multiplies the debt by a factor of $p$. For example, Sammy might charge a "modest" ten cent service fee and 1% interest rate per day, and then $f$ would be $0.1$ and $p$ would be $1.01$.

(a) What is the client's debt at the end of the first day?

(b) What is the client's debt at the end of the second day?

(c) Write a formula for the client's debt after $d$ days and find an equivalent closed form.

(d) If you borrowed \$10 from Sammy for a year, how much would you owe him?

## Hint

Let $D_d$ be the debt after $d$ evenings. Each evening transforms it as $D_d = p(D_{d-1}+f)$, a linear recurrence with a fixed point. Solve it the same way as a geometric sum by subtracting the fixed point.

## Solution

Let $D_0 = m$ and $D_d$ be the debt at the end of day $d$. The evening update is

$$D_d = p\left(D_{d-1}+f\right) = pD_{d-1}+pf.$$

(a) $D_1 = \boxed{p(m+f)}$ dollars.

(b) $D_2 = p\left(D_1+f\right) = p^2(m+f)+pf = \boxed{mp^2 + fp^2 + fp}$ dollars.

(c) The recurrence has the fixed point $D^* = \dfrac{pf}{1-p}$. Subtracting it, $D_d - D^* = p\left(D_{d-1}-D^*\right)$, so $D_d - D^* = p^d\left(m-D^*\right)$ and

$$D_d = \boxed{mp^d + \frac{pf\left(p^d-1\right)}{p-1}}.$$

Equivalently, $D_d = \left(m+\dfrac{f}{p-1}\right)p^d - \dfrac{f}{p-1}$.

(d) With $m=10$, $f=0.1$, $p=1.01$ and $d=365$,

$$D_{365} = 10(1.01)^{365} + \frac{0.1\cdot 1.01\left((1.01)^{365}-1\right)}{0.01} \approx \$\boxed{749.35}.$$

The ten-cent daily fee compounds along with the interest, which is why a \$10 loan becomes a debt of about \$750 in a year.
