---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 52
question_label: "9.1 Exercise 52"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

52. A famous sequence $\{f_n\}$, called the **Fibonacci Sequence** after Leonardo Fibonacci, who introduced it around A.D. 1200, is defined by the recursion formula

$$f_1 = f_2 = 1, \qquad f_{n+2} = f_{n+1} + f_n.$$

(a) Find $f_3$ through $f_{10}$.

(b) Let $\phi = \frac{1}{2}(1+\sqrt{5}) \approx 1.618034$. The Greeks called this number the *golden ratio*, claiming that a rectangle whose dimensions were in this ratio was "perfect." It can be shown that

$$f_n = \frac{1}{\sqrt{5}}\left[\left(\frac{1+\sqrt{5}}{2}\right)^n - \left(\frac{1-\sqrt{5}}{2}\right)^n\right] = \frac{1}{\sqrt{5}}\left[\phi^n - (-1)^n\phi^{-n}\right]$$

Check that this gives the right result for $n = 1$ and $n = 2$. The general result can be proved by induction (it is a nice challenge). More in line with this section, use this explicit formula to prove that $\lim_{n\to\infty} f_{n+1}/f_n = \phi$.

(c) Using the limit just proved, show that $\phi$ satisfies the equation $x^2 - x - 1 = 0$. Then, in another interesting twist, use the Quadratic Formula to show that the two roots of this equation are $\phi$ and $-1/\phi$, two numbers that occur in the explicit formula for $f_n$.

## Hint

For (b), divide numerator and denominator by $\phi^n$ and use $\phi > 1$. For (c), divide $f_{n+2} = f_{n+1}+f_n$ by $f_{n+1}$.

## Solution

(a) Adding successive terms: $f_3 = 2$, $f_4 = 3$, $f_5 = 5$, $f_6 = 8$, $f_7 = 13$, $f_8 = 21$, $f_9 = 34$, $f_{10} = 55$.

(b) For $n = 1$ the formula gives $\frac{1}{\sqrt{5}}(\phi - (-1)\phi^{-1}) = \frac{1}{\sqrt{5}}(\phi + \phi^{-1})$. Since $\phi - 1/\phi = 1$ and $\phi + 1/\phi = \sqrt{5}$, this is $1 = f_1$. For $n = 2$, $\frac{1}{\sqrt{5}}(\phi^2 - \phi^{-2}) = \frac{1}{\sqrt{5}}(\phi - \phi^{-1})(\phi + \phi^{-1}) = \frac{1}{\sqrt{5}}(1)(\sqrt{5}) = 1 = f_2$. For the limit, divide numerator and denominator by $\phi^n$:

$$\frac{f_{n+1}}{f_n} = \frac{\phi^{n+1} - (-1)^{n+1}\phi^{-(n+1)}}{\phi^n - (-1)^n\phi^{-n}} = \phi\cdot\frac{1 - (-1)^{n+1}\phi^{-2n-2}}{1 - (-1)^n\phi^{-2n}} \to \phi,$$

because $\phi^{-2n} \to 0$ as $\phi > 1$.

(c) Divide $f_{n+2} = f_{n+1} + f_n$ by $f_{n+1}$:

$$\frac{f_{n+2}}{f_{n+1}} = 1 + \frac{f_n}{f_{n+1}}.$$

Letting $n \to \infty$ gives $\phi = 1 + 1/\phi$, hence $\phi^2 - \phi - 1 = 0$. By the Quadratic Formula, $x = \frac{1 \pm \sqrt{5}}{2}$, i.e. the roots are $\phi = \frac{1+\sqrt{5}}{2}$ and $\frac{1-\sqrt{5}}{2}$. Since the product of the roots is $-1$, the second root is $-1/\phi$.
